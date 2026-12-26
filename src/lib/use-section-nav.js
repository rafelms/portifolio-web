import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

export const SECTIONS = ['projects', 'experience', 'about', 'contact'];

/** Seção visível e clique dos menus (cabeçalho e barra do celular). */
export function useSectionNav() {
  const { pathname } = useLocation();
  const onHome = pathname === '/';
  const [visible, setVisible] = useState(null);

  useEffect(() => {
    if (!onHome) return;
    const update = () => {
      const limit = window.innerHeight * 0.4;
      const passed = SECTIONS.filter((id) => {
        const el = document.getElementById(id);
        return el && el.getBoundingClientRect().top <= limit;
      });
      // O contato é curto e pode não chegar a 40% da tela no fim da página
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8;
      setVisible(atEnd ? 'contact' : passed.at(-1) ?? null);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [onHome]);

  // Na Home rola direto até a seção (funciona mesmo clicando no mesmo link duas vezes);
  // nas demais páginas o Link leva a "/#secao" e o ScrollToTop cuida da rolagem.
  function handleSectionClick(e, id) {
    const el = onHome && document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView();
    window.history.replaceState(null, '', `#${id}`);
  }

  const active = onHome ? visible : pathname.startsWith('/projetos/') ? 'projects' : null;
  return { active, onHome, handleSectionClick };
}
