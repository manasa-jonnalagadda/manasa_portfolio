export default function Experience() {
  const experiences = [
    {
      role: 'Generative AI Intern',
      company: 'SmartBridge',
      period: 'Nov 2025 – Jan 2026',
      bullets: [
        'Completed a virtual internship focused on Generative AI concepts using Google Cloud technologies.',
        'Gained hands-on experience with LLMs, prompt engineering, and real-world AI applications.',
        'Applied learned concepts to practical tasks involving AI-driven solutions and workflows.'
      ],
      tags: ['Generative AI', 'LLMs', 'Google Cloud', 'Prompt Engineering', 'AI Workflows']
    },
    {
      role: 'AI Research Intern',
      company: 'NCMU Thailand',
      period: 'Sep 2025 – Nov 2025',
      bullets: [
        'Built a prototype multi-agent AI system leveraging LLM-based architecture.',
        'Designed agent workflows and integrated external tools for task automation.',
        'Explored coordination between agents for efficient problem solving.'
      ],
      tags: ['Multi-Agent Systems', 'LLM Architectures', 'Task Automation', 'Agent Coordination', 'Python']
    },
    {
      role: 'Salesforce Intern',
      company: 'Smart Bridge',
      period: 'May 2025 – July 2025',
      bullets: [
        'Developed CRM interfaces using Lightning App Builder with customized components.',
        'Automated workflows and business processes to improve operational efficiency.',
        'Enhanced user interaction through system-driven UI configurations and validation logic.'
      ],
      tags: ['Salesforce CRM', 'Lightning App Builder', 'Workflow Automation', 'UI Configuration', 'Validation Logic']
    }
  ];

  return (
    <section id="experience" className="experience-section">
      <div className="section-header">
        <h2 className="section-title">Experience</h2>
        <div className="title-bar"></div>
      </div>

      <div className="experience-timeline">
        <div className="timeline-line"></div>
        {experiences.map((exp, idx) => (
          <div key={idx} className={`timeline-card-wrapper ${idx % 2 === 0 ? 'left' : 'right'}`}>
            <div className="timeline-badge-circle">
              <svg className="timeline-icon" viewBox="0 0 24 24">
                <path fill="currentColor" d="M20,6C20.58,6 21.05,6.2 21.42,6.59C21.8,7 22,7.45 22,8V19C22,19.55 21.8,20 21.42,20.4C21.05,20.8 20.58,21 20,21H4C3.42,21 2.95,20.8 2.58,20.4C2.2,20 2,19.55 2,19V8C2,7.45 2.2,7 2.58,6.59C2.95,6.2 3.42,6 4,6H8V4C8,3.42 8.2,2.95 8.58,2.58C8.95,2.2 9.42,2 10,2H14C14.58,2 15.05,2.2 15.42,2.58C15.8,2.95 16,3.42 16,4V6H20M10,4V6H14V4H10M4,8V19H20V8H4M12,11A2,2 0 0,1 14,13A2,2 0 0,1 12,15A2,2 0 0,1 10,13A2,2 0 0,1 12,11Z" />
              </svg>
            </div>
            
            <div className="timeline-card">
              <span className="card-period">{exp.period}</span>
              <h3 className="card-role">{exp.role}</h3>
              <h4 className="card-company">{exp.company}</h4>
              <ul className="card-bullets">
                {exp.bullets.map((bullet, bIdx) => (
                  <li key={bIdx}>{bullet}</li>
                ))}
              </ul>
              <div className="card-tags">
                {exp.tags.map((tag, tIdx) => (
                  <span key={tIdx} className="tech-badge">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
