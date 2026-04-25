import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="footer-logo-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 3v18h18" />
                  <path d="M7 16l4-8 4 5 4-10" />
                </svg>
              </div>
              <span>Arun<span className="footer-dot">.</span></span>
            </div>
            <p className="footer-tag">Data Scientist and Data Analyst</p>
          </div>

          <div className="footer-nav">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-copy">
            <p>(c) {new Date().getFullYear()} Arun Prajapati. Portfolio focused on data science and analytics.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
