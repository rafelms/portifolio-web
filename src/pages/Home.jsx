import Hero from '@/components/layout/Hero';
import TechTicker from '@/components/layout/TechTicker';
import About from '@/components/layout/About';
import Timeline from '@/components/layout/Timeline';
import ScrollShowcase from '@/components/layout/ScrollShowcase';
import ProjectShowcase from '@/components/layout/ProjectShowcase';
import MultiAgent from '@/components/layout/MultiAgent';

export default function Home() {
  return (
    <main>
      <Hero />
      <TechTicker />
      <About />
      <Timeline />
      <ScrollShowcase />
      <ProjectShowcase />
      <MultiAgent />
    </main>
  );
}
