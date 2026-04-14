import { Header } from '@/components/layout';
import { Footer } from '@/components/layout';
import { Hero, Projects, About } from '@/components/sections';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Projects />
      <About />
      <Footer />
    </main>
  );
}
