import { personalInfo } from '../data/portfolioData';

export default function Contact() {
  return (
    <section id="contact">
      <div className="pixel-box">
        <h2>SEND A MESSAGE IN A BOTTLE</h2>
        <p style={{ textAlign: 'center', marginBottom: '24px' }}>
          Always happy to chat about cloud architecture, enterprise systems, or that rare fish you just caught!
        </p>
        <div className="contact-links">
          <a href={`mailto:${personalInfo.email}`} className="contact-btn">EMAIL</a>
          <a href={personalInfo.linkedin} className="contact-btn secondary" target="_blank" rel="noopener noreferrer">LINKEDIN</a>
          <a href={personalInfo.github} className="contact-btn tertiary" target="_blank" rel="noopener noreferrer">GITHUB</a>
        </div>
      </div>
    </section>
  );
}
