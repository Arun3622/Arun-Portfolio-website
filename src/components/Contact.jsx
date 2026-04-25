import { useEffect, useRef, useState } from 'react';
import './Contact.css';

const contactItems = [
  {
    icon: 'Mail',
    label: 'Email',
    value: 'arunprajapati3622@gmail.com',
  },
  {
    icon: 'Base',
    label: 'Location',
    value: 'India',
  },
  {
    icon: 'Status',
    label: 'Availability',
    value: 'Open to internships, freelance work, and collaborations',
  },
];

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const Contact = () => {
  const sectionRef = useRef(null);
  const [form, setForm] = useState(initialForm);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((element) => element.classList.add('visible'));
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleChange = (event) => {
    const { id, value } = event.target;
    setForm((current) => ({ ...current, [id]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setFeedback('Please add your name, email, and message so Arun can reply properly.');
      return;
    }

    const subject = form.subject.trim() || 'Portfolio inquiry for Arun Prajapati';
    const body = [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      '',
      form.message.trim(),
    ].join('\n');

    const mailto = `mailto:arunprajapati3622@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setFeedback('Your email app should open with a draft addressed to Arun.');
  };

  return (
    <section className="contact" id="contact" ref={sectionRef}>
      <div className="container">
        <div className="contact-grid">
          <div className="contact-left reveal">
            <span className="section-label dark-label">Get In Touch</span>
            <h2 className="contact-title">
              Let&apos;s create something
              <br />
              <span>intelligent and impactful</span>
            </h2>
            <p className="contact-desc">
              If you&apos;re looking for a thoughtful data scientist who brings energy to analytics, dashboards, and machine learning problem-solving, I&apos;d love to hear about the challenge.
            </p>

            <div className="contact-details">
              {contactItems.map((item) => (
                <div key={item.label} className="contact-item">
                  <div className="ci-icon">{item.icon}</div>
                  <div>
                    <div className="ci-label">{item.label}</div>
                    <div className={`ci-value ${item.label === 'Availability' ? 'ci-available' : ''}`}>{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="contact-socials">
              <a href="https://github.com/Arun3622" target="_blank" rel="noopener noreferrer" className="social-btn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/arun-prajapati" target="_blank" rel="noopener noreferrer" className="social-btn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                LinkedIn
              </a>
            </div>
          </div>

          <div className="contact-right reveal">
            <form className="contact-form" onSubmit={handleSubmit}>
              <h3 className="form-heading">Start a conversation</h3>
              <p className="form-copy">
                Share the problem, the audience, and the outcome you want. I&apos;ll bring the data perspective.
              </p>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input type="text" id="name" value={form.name} onChange={handleChange} placeholder="Your name" required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" value={form.email} onChange={handleChange} placeholder="your@email.com" required />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input type="text" id="subject" value={form.subject} onChange={handleChange} placeholder="Dashboard, ML idea, analytics project..." />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" rows="4" value={form.message} onChange={handleChange} placeholder="Tell Arun about the problem, the data, and the impact you want to create." required></textarea>
              </div>

              {feedback && <p className="form-feedback">{feedback}</p>}

              <button type="submit" className="form-btn">
                Open Email Draft
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
