import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null); // 'sending', 'success', 'error'
  const [feedbackMsg, setFeedbackMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      setFeedbackMsg('Please fill in all required fields.');
      return;
    }

    setStatus('sending');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFeedbackMsg(`Thank you, ${formData.name}! Your simulated message has been logged. Let's connect on LinkedIn!`);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="section-header">
        <h2 className="section-title">Get In Touch</h2>
        <div className="title-bar"></div>
      </div>

      <div className="contact-grid">
        {/* Info Column */}
        <div className="contact-info-card glassmorphic">
          <h3>Contact Details</h3>
          <p className="contact-sub">Feel free to reach out for internship opportunities, project collaborations, or just to chat about AI/ML.</p>
          
          <div className="info-list">
            <div className="info-item">
              <span className="info-icon">✉️</span>
              <div className="info-text">
                <span className="info-label">Email</span>
                <a href="mailto:manasajonnalagadda10@gmail.com" className="info-link">
                  manasajonnalagadda10@gmail.com
                </a>
              </div>
            </div>

            <div className="info-item">
              <span className="info-icon">🔗</span>
              <div className="info-text">
                <span className="info-label">LinkedIn</span>
                <a 
                  href="https://linkedin.com/in/manasa-jonnalagadda" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="info-link"
                >
                  linkedin.com/in/manasa-jonnalagadda
                </a>
              </div>
            </div>

            <div className="info-item">
              <span className="info-icon">🐙</span>
              <div className="info-text">
                <span className="info-label">GitHub</span>
                <a 
                  href="https://github.com/manasa-jonnalagadda" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="info-link"
                >
                  github.com/manasa-jonnalagadda
                </a>
              </div>
            </div>

            <div className="info-item">
              <span className="info-icon">📞</span>
              <div className="info-text">
                <span className="info-label">Phone</span>
                <a href="tel:+919951379615" className="info-link">
                  +91-9951379615
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Message Form Column */}
        <div className="contact-form-card glassmorphic">
          <h3>Send a Message</h3>
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group-row">
              <div className="form-group">
                <label htmlFor="name">Name *</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  required
                />
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input 
                type="text" 
                id="subject" 
                name="subject" 
                value={formData.subject}
                onChange={handleChange}
                placeholder="Topic of discussion"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message *</label>
              <textarea 
                id="message" 
                name="message" 
                rows="5"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                required
              />
            </div>

            <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending Message...' : 'Send Message'}
            </button>

            {status === 'success' && (
              <div className="form-status-alert success anim-fade-in">
                <span>{feedbackMsg}</span>
              </div>
            )}

            {status === 'error' && (
              <div className="form-status-alert error anim-fade-in">
                <span>{feedbackMsg}</span>
              </div>
            )}
          </form>
        </div>
      </div>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Lakshmi Manasa Jonnalagadda. Built with React & CSS.</p>
      </footer>
    </section>
  );
}
