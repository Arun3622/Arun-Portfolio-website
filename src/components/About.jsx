import { useEffect, useRef } from 'react';
import './About.css';

const profileCards = [
  {
    icon: '01',
    title: 'Insight First',
    desc: 'Arun approaches data work with structure: understand the problem, analyze the signal, and communicate the result clearly.',
  },
  {
    icon: '02',
    title: 'Clear Dashboards',
    desc: 'He enjoys transforming dense metrics into dashboards leaders can trust at a glance.',
  },
  {
    icon: '03',
    title: 'Ready for Impact',
    desc: 'His work is centered on practical data science and analytics problems with professional, decision-ready output.',
  },
];

const About = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal');
    elements?.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="about" id="about" ref={sectionRef}>
      <div className="container">
        <div className="about-top">
          <div className="about-intro reveal">
            <span className="section-label">About Arun</span>
            <h2 className="section-title">
              Data science with
              <br />
              <span className="accent">clarity, curiosity, and momentum</span>
            </h2>
          </div>

          <div className="about-paragraph reveal">
            <p>
              I&apos;m <strong>Arun Prajapati</strong>, a Computer Science Engineering student focused on Data Science, analytics, and modern decision systems.
              I enjoy building experiences where numbers become strategy, dashboards become narratives, and models support confident action.
            </p>
            <p>
              My work sits at the intersection of <em>business intelligence</em>, <em>machine learning</em>, and <em>analytics storytelling</em>.
              Whether I&apos;m shaping a Power BI dashboard, cleaning a dataset, or refining a Python workflow, I aim for output that feels professional, useful, and memorable.
            </p>
          </div>
        </div>

        <div className="about-profile reveal">
          <div className="profile-panel">
            <span className="profile-label">Professional Snapshot</span>
            <h3>Arun brings analytical depth with a calm, focused builder&apos;s mindset.</h3>
            <p>
              He is most effective when the work is simple, useful, and insight-led.
              That balance helps him communicate like an analyst while building like an engineer.
            </p>
          </div>

          <div className="profile-stats">
            <div className="profile-stat">
              <strong>BI</strong>
              <span>Dashboards, DAX, star-schema modeling</span>
            </div>
            <div className="profile-stat">
              <strong>ML</strong>
              <span>Prediction, preprocessing, practical experimentation</span>
            </div>
            <div className="profile-stat">
              <strong>Focus</strong>
              <span>Career-ready data science, analytics, and dashboard work</span>
            </div>
          </div>
        </div>

        <div className="about-cards">
          {profileCards.map((card, index) => (
            <div
              key={card.title}
              className="about-card glass-card reveal"
              style={{ transitionDelay: `${index * 0.08}s` }}
            >
              <div className="about-card-icon">{card.icon}</div>
              <h3 className="about-card-title">{card.title}</h3>
              <p className="about-card-desc">{card.desc}</p>
            </div>
          ))}
        </div>

        <div className="about-info-row reveal">
          <div className="info-chip">
            <div>
              <span className="info-label">Education</span>
              <span className="info-value">B.Tech CSE Data Science</span>
            </div>
          </div>
          <div className="info-divider"></div>
          <div className="info-chip">
            <div>
              <span className="info-label">Location</span>
              <span className="info-value">India</span>
            </div>
          </div>
          <div className="info-divider"></div>
          <div className="info-chip">
            <div>
              <span className="info-label">Strength</span>
              <span className="info-value">Analytics + Visualization</span>
            </div>
          </div>
          <div className="info-divider"></div>
          <div className="info-chip">
            <div>
              <span className="info-label">Motivation</span>
              <span className="info-value">Impactful, data-driven decisions</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
