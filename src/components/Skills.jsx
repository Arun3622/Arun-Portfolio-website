import { useEffect, useRef, useState } from 'react';
import './Skills.css';

const skillsData = [
  {
    category: 'Data Analytics & BI',
    icon: 'DA',
    skills: [
      { name: 'Power BI', level: 90 },
      { name: 'Advanced Excel', level: 92 },
      { name: 'DAX Formulas', level: 85 },
      { name: 'Data Modeling', level: 88 },
      { name: 'Dashboard Design', level: 90 },
      { name: 'KPI Storytelling', level: 91 },
    ],
  },
  {
    category: 'Programming for Data',
    icon: 'PY',
    skills: [
      { name: 'Python', level: 88 },
      { name: 'SQL', level: 84 },
      { name: 'Pandas', level: 82 },
      { name: 'NumPy', level: 84 },
      { name: 'Data Cleaning', level: 88 },
      { name: 'EDA', level: 86 },
    ],
  },
  {
    category: 'Machine Learning',
    icon: 'ML',
    skills: [
      { name: 'Scikit-learn', level: 72 },
      { name: 'Feature Engineering', level: 78 },
      { name: 'Model Evaluation', level: 80 },
      { name: 'Preprocessing', level: 84 },
      { name: 'Prediction Workflows', level: 76 },
      { name: 'Statistical Thinking', level: 79 },
    ],
  },
];

const Skills = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            entry.target.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="skills" id="skills" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <span className="section-label reveal">Technical Proficiency</span>
          <h2 className="section-title reveal">A focused toolkit for <span className="accent">data science and analytics</span></h2>
          <p className="section-subtitle reveal">
            The stack is intentionally simple: analysis, dashboards, and machine learning tools that support better decisions.
          </p>
        </div>

        <div className="skills-grid">
          {skillsData.map((cat, idx) => (
            <div key={cat.category} className="skill-card glass-card reveal" style={{ transitionDelay: `${idx * 0.1}s` }}>
              <div className="skill-card-head">
                <span className="skill-card-icon">{cat.icon}</span>
                <h3 className="skill-card-title">{cat.category}</h3>
              </div>
              <div className="skill-list">
                {cat.skills.map((skill, skillIndex) => (
                  <div key={skill.name} className="skill-item">
                    <div className="skill-item-top">
                      <span className="skill-item-name">{skill.name}</span>
                      <span className="skill-item-pct">{skill.level}%</span>
                    </div>
                    <div className="skill-track">
                      <div
                        className="skill-fill"
                        style={{
                          width: visible ? `${skill.level}%` : '0%',
                          transitionDelay: `${(idx * 0.1) + (skillIndex * 0.06)}s`,
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
