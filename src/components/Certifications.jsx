import { useEffect, useRef } from 'react';
import './Certifications.css';

const credentials = [
  {
    title: 'NumPy and Python Data Analytics',
    issuer: 'Self-Directed Learning',
    detailA: '2026',
    detailB: 'Arrays, vectorization, data operations',
    badge: 'PY',
  },
  {
    title: 'Python Fundamentals for AI and ML',
    issuer: '7-Day Intensive',
    detailA: '2026',
    detailB: 'Core Python, data structures, file handling',
    badge: 'ML',
  },
  {
    title: 'Power BI Dashboard Practice',
    issuer: 'Portfolio-Based Learning',
    detailA: '2025-2026',
    detailB: 'DAX, KPI design, reporting structure',
    badge: 'BI',
  },
];

const milestones = [
  { year: '2024', event: 'Started building practical data dashboards', type: 'project' },
  { year: '2025', event: 'Improved Power BI and Excel reporting skills', type: 'learn' },
  { year: '2026', event: 'Deepened Python for data analysis and preprocessing', type: 'learn' },
  { year: '2026', event: 'Strengthened machine learning and modeling practice', type: 'cert' },
];

const typeColors = {
  cert: '#a44848',
  project: '#bc6c66',
  learn: '#d58b83',
};

const Certifications = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
          }
        });
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="certs" id="certifications" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <span className="section-label reveal">Credentials</span>
          <h2 className="section-title reveal"><span className="accent">Learning</span> and Growth</h2>
          <p className="section-subtitle reveal">
            A short view of the learning path supporting Arun&apos;s data science and analytics direction.
          </p>
        </div>

        <div className="certs-layout">
          <div className="certs-list">
            {credentials.map((item, index) => (
              <div key={item.title} className="cert-item glass-card reveal" style={{ transitionDelay: `${index * 0.1}s` }}>
                <span className="cert-icon">{item.badge}</span>
                <div className="cert-body">
                  <h3 className="cert-name">{item.title}</h3>
                  <p className="cert-issuer">{item.issuer}</p>
                  <div className="cert-meta">
                    <span>{item.detailA}</span>
                    <span>{item.detailB}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="timeline-card glass-card reveal">
            <h3 className="timeline-heading">Data Journey</h3>
            <div className="timeline-list">
              {milestones.map((item) => (
                <div key={`${item.year}-${item.event}`} className="tl-item">
                  <div className="tl-dot" style={{ background: typeColors[item.type] }}></div>
                  <div className="tl-text">
                    <span className="tl-year">{item.year}</span>
                    <span className="tl-event">{item.event}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
