import Hero from '@/components/layout/Hero';
import ScrollShowcase from '@/components/layout/ScrollShowcase';
import ProjectShowcase from '@/components/layout/ProjectShowcase';
import TechDock from '@/components/layout/TechDock';
import Timeline from '@/components/layout/Timeline';
import About from '@/components/layout/About';
import MultiAgent from '@/components/layout/MultiAgent';

export default function Home() {
  return (
    <main>
      <Hero />
      <section className="bg-surface pb-20 pt-20 md:pb-28 md:pt-28">
        <ScrollShowcase />
        <ProjectShowcase />
      </section>
      <TechDock />
      <Timeline />
      <About />
      <MultiAgent />
    </main>
  );
}
