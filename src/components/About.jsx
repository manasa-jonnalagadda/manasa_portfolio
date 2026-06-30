export default function About() {
  const educationData = [
    {
      institution: 'SRM University AP',
      degree: 'B.Tech in Computer Science (AI & ML)',
      period: 'Aug 2023 – 2027',
      score: 'CGPA: 7.7',
      description: 'Specializing in artificial intelligence and machine learning architectures, advanced algorithms, database systems, and software engineering principles.'
    },
    {
      institution: 'Aakash Institute',
      degree: 'Intermediate Education (BIEAP)',
      period: '2021 – 2023',
      score: 'Percentage: 81.4%',
      description: 'Focused on Mathematics, Physics, and Chemistry (MPC).'
    },
    {
      institution: 'Good Shepherd School',
      degree: 'Secondary School Certificate (BSEAP)',
      period: '2021',
      score: 'Percentage: 99.4%',
      description: 'Completed secondary education with honors.'
    }
  ];

  return (
    <section id="about" className="about-section">
      <div className="section-header">
        <h2 className="section-title">About Me</h2>
        <div className="title-bar"></div>
      </div>

      <div className="about-content-grid">
        <div className="about-bio-card">
          <h3>My Story</h3>
          <p>
            I am a passionate Computer Science undergraduate specializing in Artificial Intelligence and Machine Learning. 
            My journey is driven by a deep curiosity about how systems think, analyze data, and assist humans in decision making.
          </p>
          <p>
            I focus on bridging the gap between theoretical ML models and production-ready applications. 
            From implementing Retrieval-Augmented Generation (RAG) pipelines that read complex financial spreadsheets 
            to engineering Explainable AI (XAI) models that interpret neural patterns in EEG data, I build with clarity, reliability, and scale in mind.
          </p>
          <div className="bio-highlights">
            <div className="highlight-item">
              <span className="highlight-number">3+</span>
              <span className="highlight-label">AI Projects</span>
            </div>
            <div className="highlight-item">
              <span className="highlight-number">3</span>
              <span className="highlight-label">Internships</span>
            </div>
            <div className="highlight-item">
              <span className="highlight-number">7.7</span>
              <span className="highlight-label">CGPA</span>
            </div>
          </div>
        </div>

        <div className="about-education-card">
          <h3>Education</h3>
          <div className="education-timeline">
            {educationData.map((edu, idx) => (
              <div key={idx} className="education-item">
                <div className="edu-dot"></div>
                <div className="edu-header">
                  <h4>{edu.institution}</h4>
                  <span className="edu-period">{edu.period}</span>
                </div>
                <h5 className="edu-degree">{edu.degree}</h5>
                <span className="edu-badge">{edu.score}</span>
                <p className="edu-desc">{edu.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
