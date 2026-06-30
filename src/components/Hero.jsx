import { useState, useEffect } from 'react';

export default function Hero() {
  const titles = [
    'AI & ML Specialist',
    'Generative AI Developer',
    'RAG Systems Engineer',
    'CS Undergraduate'
  ];

  const [titleIndex, setTitleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const fullText = titles[titleIndex];
    const typingSpeed = isDeleting ? 40 : 100;

    if (!isDeleting && currentText === fullText) {
      // Pause when full text is typed
      timer = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setTitleIndex((prevIndex) => (prevIndex + 1) % titles.length);
    } else {
      timer = setTimeout(() => {
        setCurrentText((prev) =>
          isDeleting ? prev.slice(0, -1) : fullText.slice(0, prev.length + 1)
        );
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, titleIndex]);

  // Terminal commands mock
  const [terminalLines, setTerminalLines] = useState([
    'Initializing AI-Portfolio-Core v2.6.30...',
  ]);

  useEffect(() => {
    const commands = [
      'Loading neural model weights... OK',
      'Connecting to RAG Knowledge Base... Connected',
      'Configuring Explainable AI (XAI) interpreter... Ready',
      'Executing system_diagnostics.py...',
      'Status: ACTIVE | Ready to build next-gen AI solutions.'
    ];

    let delay = 1000;
    commands.forEach((cmd, index) => {
      setTimeout(() => {
        setTerminalLines((prev) => [...prev, cmd]);
      }, delay);
      delay += 800 + Math.random() * 600; // random intervals
    });
  }, []);

  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-grid">
        <div className="hero-text-content">
          <div className="hero-badge">Welcome to my space</div>
          <h1 className="hero-title">
            Hi, I'm <br />
            <span className="gradient-text">Lakshmi Manasa</span>
          </h1>
          <h2 className="hero-subtitle">
            I am a <span className="typewriter-text">{currentText}</span>
            <span className="cursor-blink">|</span>
          </h2>
          <p className="hero-description">
            Undergraduate in Computer Science specializing in AI & ML. Experienced in 
            building scalable AI pipelines using Retrieval-Augmented Generation (RAG), 
            Large Language Models (LLMs), and Explainable AI (XAI) to solve real-world problems.
          </p>

          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => handleScrollTo('projects')}>
              Explore Projects
            </button>
            <button className="btn btn-secondary" onClick={() => handleScrollTo('contact')}>
              Let's Talk
            </button>
          </div>
        </div>

        {/* Right column: Interactive mock code editor / terminal */}
        <div className="hero-terminal-container">
          <div className="terminal-header">
            <div className="terminal-buttons">
              <span className="term-dot close"></span>
              <span className="term-dot minimize"></span>
              <span className="term-dot expand"></span>
            </div>
            <span className="terminal-title">manasa_agent_interface.sh</span>
          </div>
          <div className="terminal-body">
            <div className="terminal-line">
              <span className="term-prompt">visitor@manasa-core:~$</span> cat summary.json
            </div>
            <div className="terminal-output">
              {`{
  "name": "Lakshmi Manasa Jonnalagadda",
  "focus": "Generative AI / ML / RAG / XAI",
  "education": "B.Tech CSE (AI & ML) @ SRM AP",
  "status": "Ready for Internships & Collaborations"
}`}
            </div>
            
            {terminalLines.map((line, idx) => (
              <div key={idx} className="terminal-line anim-fade-in">
                <span className="term-prompt-arrow">&gt;</span> {line}
              </div>
            ))}
            <div className="terminal-line">
              <span className="term-prompt">visitor@manasa-core:~$</span> <span className="cursor-blink">_</span>
            </div>
          </div>
        </div>
      </div>

      <div className="scroll-indicator" onClick={() => handleScrollTo('about')}>
        <span>Scroll Down</span>
        <div className="scroll-mouse">
          <div className="scroll-wheel"></div>
        </div>
      </div>
    </section>
  );
}
