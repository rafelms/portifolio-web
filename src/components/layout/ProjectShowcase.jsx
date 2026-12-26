import { useMemo } from 'react';
import { FeatureCarousel } from '@/components/ui/animated-feature-carousel';
import { getProjects, shortTitle, themedImage } from '@/data/projects';
import { useI18n } from '@/lib/i18n-context';
import { useTheme } from '@/lib/theme-context';

const ProjectShowcase = () => {
  const { t, locale } = useI18n();
  const { theme } = useTheme();

  const items = useMemo(
    () =>
      getProjects(locale).map((project) => ({
        id: project.slug,
        name: shortTitle(project.title),
        kicker: `${project.category}, ${t.showcase.status[project.status]}`,
        title: project.title,
        description: project.description,
        href: `/projetos/${project.slug}`,
        images: project.gallery.slice(0, 2).map((src) => themedImage(src, theme)),
        tags: project.tags,
      })),
    [locale, t, theme]
  );

  return (
    <div id="projects" className="page mt-20 md:mt-28">
      <h2 className="title-section">{t.showcase.title}</h2>
      <p className="mt-3 text-[19px] text-muted">{t.showcase.subtitle}</p>
      <FeatureCarousel items={items} labels={t.showcase.carousel} className="mt-8" />
    </div>
  );
};

export default ProjectShowcase;
