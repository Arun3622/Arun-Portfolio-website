import { useEffect, useRef } from 'react';
import './Projects.css';

const projectsData = [
  {
    title: 'AI-Powered Options Trading Bot',
    description: 'Automated analytics workflow using Fyers API for live market monitoring, signal generation, trade execution, and alerting.',
    tags: ['Python', 'Data Analysis', 'Fyers API', 'Automation'],
    category: 'Data Science',
    icon: 'DS',
    github: 'https://github.com/Arun3622?tab=repositories',
    linkLabel: 'View GitHub Work',
  },
  {
    title: 'Power BI E-commerce Dashboard',
    description: 'Interactive sales dashboard with revenue tracking, category analysis, customer behavior insights, and monthly performance trends.',
    tags: ['Power BI', 'DAX', 'Data Modeling'],
    category: 'Data Analytics',
    icon: 'BI',
    github: 'https://github.com/Arun3622?tab=repositories',
    linkLabel: 'View GitHub Work',
  },
  {
    title: 'Star Schema Data Model',
    description: 'Structured star schema with dimension and fact tables for scalable analytics, reporting accuracy, and clean business intelligence workflows.',
    tags: ['Power BI', 'Star Schema', 'Modeling'],
    category: 'Data Analytics',
    icon: 'DM',
    github: 'https://github.com/Arun3622?tab=repositories',
    linkLabel: 'View GitHub Work',
  },
  {
    title: 'Real-time Stock Market Dashboard',
    description: 'Live Excel-based dashboard for stock movement analysis, return comparison, and buyer-seller trend tracking through connected market data.',
    tags: ['Excel', 'KPIs', 'Live Data', 'Analysis'],
    category: 'Data Analytics',
    icon: 'EX',
    github: 'https://github.com/Arun3622/excel-stock-market-dashboard',
    linkLabel: 'View Project Repo',
  },
  {
    title: 'Call Centre Performance Dashboard',
    description: 'Business dashboard built with Power Pivot, DAX, and Excel formulas to analyze calls, trends, agent performance, and revenue movement.',
    tags: ['Excel', 'Power Pivot', 'DAX', 'Reporting'],
    category: 'Data Analytics',
    icon: 'KP',
    github: 'https://github.com/Arun3622?tab=repositories',
    linkLabel: 'View GitHub Work',
  },
  {
    title: 'Stock Market News Sentiment Dashboard',
    description: 'Analytics-driven dashboard for market news sentiment, index tracking, and signal interpretation across key financial indicators.',
    tags: ['Sentiment Analysis', 'Analytics', 'Market Data'],
    category: 'Data Science',
    icon: 'ML',
    github: 'https://github.com/Arun3622?tab=repositories',
    linkLabel: 'View GitHub Work',
  },
];

const Projects = () => {
  const sectionRef = useRef(null);
  const featuredProjects = projectsData.slice(0, 4);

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
    <section className="projects" id="projects" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <span className="section-label reveal">Portfolio</span>
          <h2 className="section-title reveal">Selected <span className="accent">analytics and data science work</span></h2>
          <p className="section-subtitle reveal">
            A small set of focused projects built to turn raw data into clearer decisions, cleaner dashboards, and useful analysis.
          </p>
        </div>

        <div className="projects-grid">
          {featuredProjects.map((project, index) => (
            <div key={project.title} className="project-card glass-card reveal" style={{ transitionDelay: `${index * 0.08}s` }}>
              <div className="project-top">
                <span className="project-icon">{project.icon}</span>
                <span className="project-cat">{project.category}</span>
              </div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="project-tag">{tag}</span>
                ))}
              </div>
              <div className="project-bottom">
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                  <span>{project.linkLabel}</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
