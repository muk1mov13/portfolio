import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Projects from './components/Projects';
import Services from './components/Services';
import TechOrbit from './components/TechOrbit';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import { useGitHub } from './hooks/useGitHub';

export default function App() {
  const { data: github, status } = useGitHub();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats github={github} status={status} />
        <Projects github={github} status={status} />
        <Services />
        <TechOrbit />
        <Testimonials />
        <Contact />
      </main>
    </>
  );
}
