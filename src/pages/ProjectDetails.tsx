import { useLayoutEffect, useRef, useState } from "react";
import { ChevronLeft, X } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import RowList from "@/components/ui/row-list";
import { getProjects, themedImage } from "@/data/projects";
import { useI18n } from "@/lib/i18n-context";
import { useTheme } from "@/lib/theme-context";

function ImageDialog({ src, label, closeLabel, onClose }: {
  src: string;
  label: string;
  closeLabel: string;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  // <dialog> nativo: prende o foco e fecha com Esc. O layout effect roda close() antes
  // de o elemento sair da página, o que devolve o foco ao botão de origem.
  useLayoutEffect(() => {
    const dialog = ref.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog?.showModal();
    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={onClose}
      onClick={(e) => {
        if (!(e.target instanceof HTMLImageElement)) onClose();
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none place-items-center bg-background/95 p-4 pt-20 backdrop:bg-transparent open:grid md:p-16"
    >
      <button type="button" onClick={onClose} aria-label={closeLabel} className="button-icon absolute right-4 top-4 md:right-6 md:top-6">
        <X size={20} aria-hidden="true" />
      </button>
      <img src={src} alt={label} className="max-h-full min-h-0 max-w-full rounded-2xl object-contain shadow-[0_0_0_1px_var(--hairline)]" />
    </dialog>
  );
}

export default function ProjectDetails() {
  const { slug } = useParams();
  const { t, locale } = useI18n();
  const { theme } = useTheme();
  const [openImage, setOpenImage] = useState<number | null>(null);

  const projects = getProjects(locale);
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];

  if (!project) return <Navigate to="/" replace />;

  const d = t.projectDetails;
  const nextProject = projects[(index + 1) % projects.length];
  const imageAlt = (i: number) => `${d.screenshot} ${i + 1}, ${project.title}`;
  const gallery = project.gallery.map((src) => themedImage(src, theme));
  const [cover, ...others] = gallery;
  const action = project.link
    ? { href: project.link, label: d.accessProject }
    : project.repo
      ? { href: project.repo, label: d.viewRepo }
      : null;

  return (
    <main>
      <header className="page pb-16 pt-6 md:pb-[72px]">
        <Link to="/#projects" className="link -ml-1.5 gap-0.5">
          <ChevronLeft size={20} aria-hidden="true" />
          {d.backToPortfolio}
        </Link>
        <h1 className="mt-6 text-balance text-[clamp(40px,6.4vw,88px)] font-bold leading-none tracking-[-0.045em]">{project.title}</h1>
        <p className="mt-5 max-w-[32em] text-[clamp(20px,2.2vw,28px)] font-medium leading-[1.3] tracking-[-0.02em]">{project.description}</p>
        {action && (
          <a href={action.href} target="_blank" rel="noopener noreferrer" className="button-primary mt-8">
            {action.label}
          </a>
        )}
      </header>

      <div className="bg-surface py-10 md:py-16">
        <div className="page">
          <button type="button" onClick={() => setOpenImage(0)} aria-label={`${d.openImage}: ${imageAlt(0)}`} className="block w-full cursor-zoom-in rounded-3xl">
            <img src={cover} alt="" className="w-full rounded-2xl shadow-[0_0_0_1px_var(--hairline),0_30px_60px_-30px_rgba(0,0,0,0.25)] md:rounded-3xl" />
          </button>
        </div>
      </div>

      <div className="page grid items-start gap-x-16 gap-y-12 py-16 md:py-[88px] lg:grid-cols-[minmax(0,3fr)_minmax(0,1.3fr)]">
        <div className="space-y-12">
          {[[d.problem, project.problem], [d.solution, project.solution]].map(([title, text]) => (
            <section key={title}>
              <h2 className="text-[28px] font-semibold leading-tight tracking-[-0.02em]">{title}</h2>
              <p className="mt-3 max-w-[38em] text-[19px] leading-[1.55] text-muted">{text}</p>
            </section>
          ))}
        </div>
        <RowList
          className="bg-surface sm:[&>div]:flex-col"
          titleClass=""
          rows={[
            { title: d.role, text: project.role },
            { title: d.period, text: project.period },
            { title: d.technologies, text: project.tags.join(", ") },
          ]}
        />
      </div>

      {others.length > 0 && (
        <div className="page grid gap-6 pb-16 md:grid-cols-2 md:pb-[88px]">
          {others.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setOpenImage(i + 1)}
              aria-label={`${d.openImage}: ${imageAlt(i + 1)}`}
              className="cursor-zoom-in rounded-[20px]"
            >
              <img
                src={src}
                alt=""
                loading="lazy"
                className="aspect-[16/10] w-full rounded-[20px] object-cover object-top shadow-[0_0_0_1px_var(--hairline)]"
              />
            </button>
          ))}
        </div>
      )}

      {project.testimonial && (
        <section className="bg-surface py-16 md:py-[88px]">
          <figure className="page">
            <blockquote className="max-w-[32em] text-[clamp(20px,2.2vw,28px)] font-medium leading-[1.4] tracking-[-0.02em]">
              “{project.testimonial.content}”
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4">
              <img src={project.testimonial.avatar} alt="" loading="lazy" className="h-14 w-14 rounded-full object-cover" />
              <span>
                <span className="block font-semibold">{project.testimonial.name}</span>
                <span className="block text-[15px] text-muted">
                  {project.testimonial.role}, {project.testimonial.company}
                </span>
              </span>
            </figcaption>
          </figure>
        </section>
      )}

      <nav aria-label={d.nextProject} className="page">
        <div className="border-t border-line py-10 text-center">
          <p className="text-[15px] text-muted">{d.nextProject}</p>
          <Link to={`/projetos/${nextProject.slug}`} className="link text-[28px] font-semibold leading-tight tracking-[-0.02em]">
            {nextProject.title}
          </Link>
        </div>
      </nav>

      {openImage !== null && (
        <ImageDialog
          src={gallery[openImage]}
          label={imageAlt(openImage)}
          closeLabel={d.closeImage}
          onClose={() => setOpenImage(null)}
        />
      )}
    </main>
  );
}
