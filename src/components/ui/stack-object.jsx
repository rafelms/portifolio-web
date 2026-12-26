import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Check, Pause, Play, RotateCcw, RotateCw } from 'lucide-react';
import { useI18n } from '@/lib/i18n-context';

// De baixo para cima na pilha
const LAYERS = ['delivery', 'data', 'api', 'interface'];
const ROUTES = [
  ['POST /documents', '202'],
  ['POST /ask', '200'],
  ['GET /questions', '200'],
  ['GET /ready', '200'],
];
const THICKNESS = [2, 4, 6, 8, 10, 12, 14, 16];
const DRAG_THRESHOLD = 6;

function Rows({ rows }) {
  return (
    <div className="font-mono text-[17px]">
      {rows.map(([name, value]) => (
        <div key={name} className="flex justify-between border-t border-line/70 py-[9px]">
          <span>{name}</span>
          <span className="text-muted">{value}</span>
        </div>
      ))}
    </div>
  );
}

function LayerContent({ id, s }) {
  if (id === 'api') return <Rows rows={ROUTES} />;
  if (id === 'data') return <Rows rows={s.rows} />;
  if (id === 'delivery') {
    return [s.tests, 'gitleaks', 'Semgrep', 'Trivy'].map((name) => (
      <div key={name} className="flex items-center gap-3 py-2 text-lg font-medium">
        <Check size={20} strokeWidth={3} className="text-success" />
        {name}
      </div>
    ));
  }
  return (
    <>
      <div className="rounded-2xl bg-surface px-[18px] py-3.5 text-lg">{s.question}</div>
      <div className="mt-3.5 rounded-2xl bg-button px-[18px] py-4 text-lg leading-[1.4] text-white">
        {s.answer}
        <strong className="block font-semibold">{s.source}</strong>
      </div>
    </>
  );
}

/** Projeto aberto em camadas 3D: gira ao arrastar e abre a camada tocada. */
export default function StackObject() {
  const { t } = useI18n();
  const s = t.stack;
  const reduceMotion = useReducedMotion();

  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(-1);
  const [playing, setPlaying] = useState(!reduceMotion);

  const stage = useRef(null);
  const scene = useRef(null);
  // Valores que mudam a cada quadro ficam fora do estado do React
  const pose = useRef({ z: -36, x: 54, speed: 0, time: 0, drag: null });

  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (reduceMotion) setPlaying(false);
  }, [reduceMotion]);

  useEffect(() => {
    let frame = 0;
    let last = 0;
    const tick = (now) => {
      const p = pose.current;
      const dt = last ? Math.min(now - last, 50) : 0;
      last = now;
      if (!p.drag) {
        if (playing) p.time += dt;
        p.z += p.speed;
        p.speed = reduceMotion ? 0 : p.speed * 0.94;
      }
      const scale = Math.min(1, stage.current.clientWidth / 600);
      const y = 56 * scale + Math.sin(p.time / 1300) * 7;
      const z = p.z + Math.sin(p.time / 2600) * 9;
      scene.current.style.transform = `scale(${scale}) translateY(${y}px) rotateX(${p.x}deg) rotateZ(${z}deg)`;
      frame = requestAnimationFrame(tick);
    };
    // Só anima enquanto o objeto está na tela
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    observer.observe(stage.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [playing, reduceMotion]);

  function pick(index) {
    setOpen(true);
    setSelected((current) => (current === index ? -1 : index));
  }

  function rotate(degrees) {
    if (reduceMotion) pose.current.z += degrees;
    else pose.current.speed = degrees * 0.062; // com o atrito de 0,94 soma cerca de "degrees"
  }

  function handlePointerDown(e) {
    const p = pose.current;
    p.speed = 0;
    p.drag = { startX: e.clientX, startY: e.clientY, lastX: e.clientX, z: p.z, x: p.x, moved: false };
  }

  function handlePointerMove(e) {
    const p = pose.current;
    const d = p.drag;
    if (!d) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (!d.moved) {
      if (Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
      d.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    p.z = d.z - dx * 0.35;
    p.x = Math.max(28, Math.min(72, d.x - dy * 0.2));
    p.speed = reduceMotion ? 0 : -(e.clientX - d.lastX) * 0.25;
    d.lastX = e.clientX;
  }

  function handlePointerUp(e) {
    const d = pose.current.drag;
    pose.current.drag = null;
    if (!d || d.moved) return;
    const layer = e.target.closest('[data-layer]');
    if (layer) pick(Number(layer.dataset.layer));
  }

  function cancelDrag() {
    pose.current.drag = null;
  }

  return (
    <div className="min-w-0">
      {/* O desenho é só visual: os botões e a legenda abaixo dão o mesmo acesso */}
      <div
        ref={stage}
        aria-hidden="true"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={cancelDrag}
        onPointerLeave={(e) => {
          if (!e.currentTarget.hasPointerCapture(e.pointerId)) cancelDrag();
        }}
        className="grid h-[clamp(440px,46vw,600px)] cursor-grab touch-pan-y select-none place-items-center active:cursor-grabbing"
        style={{ perspective: 1800, background: 'radial-gradient(closest-side, var(--glow), transparent)' }}
      >
        <div
          ref={scene}
          className="relative h-[270px] w-[380px] [transform-style:preserve-3d]"
          style={{ transform: 'rotateX(54deg) rotateZ(-36deg)' }}
        >
          {LAYERS.map((id, i) => {
            const active = selected === i;
            const edge = `rgb(var(--${active ? 'ring' : 'edge'}))`;
            const height = (i - 1.5) * (open ? 96 : 20) + (selected >= 0 && i > selected ? 120 : 0);
            return (
              <div
                key={id}
                className="absolute inset-0 transition-transform duration-700 ease-apple [transform-style:preserve-3d] motion-reduce:transition-none"
                style={{ transform: `translate3d(${active ? -120 : 0}px, 0, ${height}px)` }}
              >
                {THICKNESS.map((depth) => (
                  <div
                    key={depth}
                    className="absolute inset-0 rounded-[26px]"
                    style={{ background: edge, transform: `translateZ(-${depth}px)` }}
                  />
                ))}
                <div
                  data-layer={i}
                  className="absolute inset-0 cursor-pointer rounded-[26px] bg-card px-7 py-6"
                  style={{ boxShadow: `inset 0 0 0 1px ${edge}` }}
                >
                  <div className="mb-3 text-2xl font-semibold leading-tight tracking-[-0.02em]">{s.layers[id].name}</div>
                  <LayerContent id={id} s={s} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <div role="group" aria-label={s.label} className="flex rounded-full bg-fill p-1">
          {[3, 2, 1, 0].map((i) => (
            <button
              key={i}
              type="button"
              aria-pressed={selected === i}
              onClick={() => pick(i)}
              className="segment px-3.5 sm:px-[18px]"
            >
              {s.layers[LAYERS[i]].name}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" className="button-icon" aria-label={s.rotateLeft} onClick={() => rotate(-45)}>
            <RotateCcw size={18} aria-hidden="true" />
          </button>
          <button type="button" className="button-icon" aria-label={s.rotateRight} onClick={() => rotate(45)}>
            <RotateCw size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="button-icon"
            aria-label={playing ? s.pause : s.play}
            onClick={() => setPlaying((value) => !value)}
          >
            {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <p aria-live="polite" className="mx-auto mt-4 min-h-[52px] max-w-[32em] text-balance text-center text-muted">
        {selected < 0 ? s.hint : s.layers[LAYERS[selected]].text}
      </p>
    </div>
  );
}
