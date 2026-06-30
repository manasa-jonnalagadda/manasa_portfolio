export default function Skills() {
  const skillCategories = [
    {
      title: 'AI / Machine Learning',
      icon: '🧠',
      skills: [
        { name: 'Generative AI & LLM APIs', level: 90 },
        { name: 'Retrieval-Augmented Generation (RAG)', level: 95 },
        { name: 'Explainable AI (XAI)', level: 85 },
        { name: 'Machine Learning Pipelines', level: 80 }
      ]
    },
    {
      title: 'Languages & Backend',
      icon: '⚙️',
      skills: [
        { name: 'Python', level: 90 },
        { name: 'C / C++', level: 85 },
        { name: 'Node.js', level: 75 },
        { name: 'Flask', level: 80 }
      ]
    },
    {
      title: 'Frontend & Database',
      icon: '💻',
      skills: [
        { name: 'React', level: 85 },
        { name: 'HTML5 & CSS3', level: 90 },
        { name: 'Bootstrap', level: 85 },
        { name: 'MySQL', level: 80 }
      ]
    },
    {
      title: 'Core CS Concepts',
      icon: '📚',
      skills: [
        { name: 'Data Structures & Algorithms', level: 90 },
        { name: 'Object-Oriented Programming (OOP)', level: 85 },
        { name: 'DBMS & System Design', level: 80 },
        { name: 'Operating Systems & Networks', level: 75 }
      ]
    }
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="section-header">
        <h2 className="section-title">Technical Skills</h2>
        <div className="title-bar"></div>
      </div>

      <div className="skills-grid">
        {skillCategories.map((cat, idx) => (
          <div key={idx} className="skills-category-card glassmorphic">
            <div className="category-header">
              <span className="category-icon">{cat.icon}</span>
              <h3>{cat.title}</h3>
            </div>
            
            <div className="skills-list">
              {cat.skills.map((skill, sIdx) => (
                <div key={sIdx} className="skill-item">
                  <div className="skill-info">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-percentage">{skill.level}%</span>
                  </div>
                  <div className="skill-bar-track">
                    <div 
                      className="skill-bar-fill" 
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
