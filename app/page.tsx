import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Expertise } from '@/components/Expertise';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <main className="bg-black">
      <Hero />
      <About />
      <Expertise />
      <Contact />
      <Footer />
    </main>
  );
}
