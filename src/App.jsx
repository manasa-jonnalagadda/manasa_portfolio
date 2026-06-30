import Navbar from './components/Navbar';
import NeuralBackground from './components/NeuralBackground';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  return (
    <>
      {/* Dynamic Background */}
      <NeuralBackground />

      {/* Navigation */}
      <Navbar />

      {/* Main Sections Wrapper */}
      <main className="main-wrapper" style={{ position: 'relative', zIndex: 1 }}>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
    </>
  );
}

export default App;
