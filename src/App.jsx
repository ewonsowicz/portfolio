import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


function App() {
  const [darkMode, setDarkMode] = useState(false); // State for dark mode

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  };

  return (

    <div className={`App ${darkMode ? 'dark' : ''}`}>
      {/* Light/Dark mode toggle */}
      <button onClick={toggleDarkMode} className="toggle-btn">
        Toggle {darkMode ? 'Light' : 'Dark'} Mode
      </button>

      <header>
        <h1>WonsoWeb</h1>
      </header>

      <nav>
        <ul>
          <li><a href="#about">About Me</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <section id="intro">
        <h2>About Me</h2>
        <p>
          I'm Eva Wonsowicz, an undergraduate studying CS at Yale. Welcome to my online hub!
        </p>
        <p>
          My technical interests include cybersecurity, digital privacy, and FOSS projects.
        </p>
        <p>
          My non-technical interests include reading, Wikipedia editing, and the daily New York Times games.
        </p>
      </section>

      <section id="projects">
        <h2>Projects</h2>
        <div className="projects-cards">
          <div className="project-card">
            <h3>GrocerScope</h3>
            <p>Finds cheapest groceries in your zip code! Made in Python using Django, with Gemini API integration.</p>
            <a href="https://devpost.com/software/grocerscope" target="_blank" rel="noopener noreferrer"><em>View Project</em></a>
          </div>
          <div className="project-card">
            <h3>CamelUp Extended</h3>
            <p>Python implementation of the CamelUp board game for the command line.</p>
            <a href="https://github.com/CS2X-2025/camel-up-ext-cs2x-the-team" target="_blank" rel="noopener noreferrer"><em>View Project</em></a>
          </div>
        </div>
      </section>

      <section id="skills">
        <h2>Skills & Experience</h2>
        <ul>
          <li>Python</li>
          <li>Java</li>
          <li>HTML/CSS</li>
          <li>JavaScript (learning)</li>
        </ul>
      </section>

      <section id="contact">
        <h2>Contact</h2>
        <ul>
          <li><a href="mailto:eva.wonsowicz@yale.edu">Email</a></li>
          <li><a href="https://github.com/ewonsowicz" target="_blank" rel="noopener noreferrer">GitHub</a></li>
          <li><a href="https://devpost.com/ewonsowicz" target="_blank" rel="noopener noreferrer">DevPost</a></li>
        </ul>
      </section>
    </div>
  );
}

export default App;