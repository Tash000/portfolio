import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      {/* Fixed neon atmosphere — soft gradients, no filters */}
      <div className="fx" aria-hidden="true">
        <div className="fx__blob fx__blob--1" />
        <div className="fx__blob fx__blob--2" />
        <div className="fx__blob fx__blob--3" />
        <div className="fx__grid" />
        <div className="fx__noise" />
      </div>

      <div className="app">
        <Navbar />

        <main id="main">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>

        <Footer />
      </div>
    </>
  );
}

export default App;
