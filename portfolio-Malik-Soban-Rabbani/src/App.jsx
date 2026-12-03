import { useState } from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Skills from './components/Skills/Skills';
import Projects from './components/Projects/Projects';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import data from './data/data';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="bg-paper text-ink dark:bg-ink dark:text-white font-body antialiased transition-colors">
        <Navbar
          {...data.navbar}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode((prev) => !prev)}
        />
        <main>
          <Hero {...data.hero} />
          <About {...data.about} />
          <Skills {...data.skills} />
          <Projects {...data.projects} />
          <Contact {...data.contact} />
        </main>
        <Footer {...data.footer} />
      </div>
    </div>
  );
}

export default App;
