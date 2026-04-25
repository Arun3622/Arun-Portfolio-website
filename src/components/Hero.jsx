import { useEffect, useRef, useState } from 'react';
import './Hero.css';

const roles = [
  'Data Scientist',
  'Data Analyst',
  'Power BI Developer',
  'Machine Learning Enthusiast',
  'Analytics Problem Solver',
];

const radarPoints = [
  { label: 'BI', angle: -90, distance: 82 },
  { label: 'ML', angle: -18, distance: 78 },
  { label: 'SQL', angle: 42, distance: 68 },
  { label: 'EDA', angle: 118, distance: 76 },
  { label: 'Py', angle: 192, distance: 82 },
];

const Hero = () => {
  const [displayText, setDisplayText] = useState(() => {
    if (typeof window === 'undefined') return '';
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? roles[0] : '';
  });
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const sceneRef = useRef(null);
  const chartRef = useRef(null);
  const pointerFrameRef = useRef(0);
  const pointerPositionRef = useRef({ x: 0.5, y: 0.5 });
  const motionAllowed = typeof window === 'undefined'
    ? true
    : !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hoverCapable = typeof window === 'undefined'
    ? true
    : window.matchMedia('(hover: hover)').matches;

  useEffect(() => {
    if (!motionAllowed) return undefined;

    const current = roles[roleIndex];
    let timeout;

    if (!isDeleting && charIndex <= current.length) {
      timeout = setTimeout(() => {
        setDisplayText(current.substring(0, charIndex));
        setCharIndex(charIndex + 1);
      }, 80);
    } else if (!isDeleting && charIndex > current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1600);
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setDisplayText(current.substring(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      }, 38);
    } else if (isDeleting && charIndex === 0) {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }, 120);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, motionAllowed, roleIndex]);

  useEffect(() => {
    const canvas = chartRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    let logicalWidth = 440;
    let logicalHeight = 260;

    const resizeCanvas = () => {
      const nextWidth = Math.min(canvas.parentElement?.clientWidth ?? 440, 440);
      logicalWidth = Math.max(280, Math.floor(nextWidth));
      logicalHeight = logicalWidth < 360 ? 220 : 260;
      canvas.width = logicalWidth * dpr;
      canvas.height = logicalHeight * dpr;
      canvas.style.width = '100%';
      canvas.style.height = `${logicalHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    let frame = 0;
    let animationFrame;

    const points = Array.from({ length: 18 }, (_, index) => {
      const x = 26 + index * 24;
      const trend = 188 - index * 4.9;
      const seasonal = Math.sin(index * 0.72) * 18;
      return { x, baseY: trend + seasonal };
    });

    const draw = () => {
      ctx.clearRect(0, 0, logicalWidth, logicalHeight);

      const fill = ctx.createLinearGradient(0, 0, logicalWidth, logicalHeight);
      fill.addColorStop(0, 'rgba(164, 72, 72, 0.1)');
      fill.addColorStop(1, 'rgba(255, 255, 255, 0.02)');
      ctx.fillStyle = fill;
      ctx.fillRect(0, 0, logicalWidth, logicalHeight);

      ctx.strokeStyle = 'rgba(164, 72, 72, 0.14)';
      ctx.lineWidth = 1;
      for (let row = 0; row <= 5; row += 1) {
        const y = 24 + row * 36;
        ctx.beginPath();
        ctx.moveTo(20, y);
        ctx.lineTo(logicalWidth - 20, y);
        ctx.stroke();
      }
      for (let col = 0; col <= 10; col += 1) {
        const x = 22 + col * 38;
        ctx.beginPath();
        ctx.moveTo(x, 18);
        ctx.lineTo(x, logicalHeight - 18);
        ctx.stroke();
      }

      const animatedPoints = points.map((point, index) => {
        const pulse = Math.sin(frame * 0.018 + index * 0.6) * 8;
        return { x: point.x, y: point.baseY + pulse };
      });

      ctx.beginPath();
      ctx.moveTo(animatedPoints[0].x, logicalHeight - 22);
      animatedPoints.forEach((point) => ctx.lineTo(point.x, point.y));
      ctx.lineTo(animatedPoints[animatedPoints.length - 1].x, logicalHeight - 22);
      ctx.closePath();
      const area = ctx.createLinearGradient(0, 34, 0, logicalHeight);
      area.addColorStop(0, 'rgba(164, 72, 72, 0.22)');
      area.addColorStop(0.6, 'rgba(164, 72, 72, 0.06)');
      area.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = area;
      ctx.fill();

      ctx.beginPath();
      animatedPoints.forEach((point, index) => {
        if (index === 0) {
          ctx.moveTo(point.x, point.y);
          return;
        }
        const previous = animatedPoints[index - 1];
        const controlX = (previous.x + point.x) / 2;
        ctx.quadraticCurveTo(controlX, previous.y, point.x, point.y);
      });
      ctx.strokeStyle = '#a44848';
      ctx.lineWidth = 3;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.shadowColor = 'rgba(164, 72, 72, 0.2)';
      ctx.shadowBlur = 20;
      ctx.stroke();
      ctx.shadowBlur = 0;

      animatedPoints.forEach((point, index) => {
        if (index % 3 !== 0) return;
        ctx.beginPath();
        ctx.arc(point.x, point.y, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = '#fff7f6';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(point.x, point.y, 7.5, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(164, 72, 72, 0.24)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });

      const barValues = [82, 56, 88, 72, 94, 84, 64];
      barValues.forEach((value, index) => {
        const barHeight = value * 0.46;
        const x = 42 + index * 48;
        const y = logicalHeight - 36 - barHeight;
        const gradient = ctx.createLinearGradient(0, y, 0, logicalHeight - 28);
        gradient.addColorStop(0, 'rgba(164, 72, 72, 0.55)');
        gradient.addColorStop(1, 'rgba(164, 72, 72, 0.12)');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.roundRect(x, y, 22, barHeight, [10, 10, 4, 4]);
        ctx.fill();
      });

      frame += 1;
      if (motionAllowed) {
        animationFrame = requestAnimationFrame(draw);
      }
    };

    resizeCanvas();
    draw();
    window.addEventListener('resize', resizeCanvas);
    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [motionAllowed]);

  useEffect(() => {
    return () => {
      cancelAnimationFrame(pointerFrameRef.current);
    };
  }, []);

  const applySceneRotation = (x, y) => {
    const element = sceneRef.current;
    if (!element) return;

    const rotateX = (0.5 - y) * 10;
    const rotateY = (x - 0.5) * 14;
    element.style.setProperty('--rotate-x', `${rotateX.toFixed(2)}deg`);
    element.style.setProperty('--rotate-y', `${rotateY.toFixed(2)}deg`);
    element.style.setProperty('--glow-x', `${(x * 100).toFixed(1)}%`);
    element.style.setProperty('--glow-y', `${(y * 100).toFixed(1)}%`);
  };

  const handlePointerMove = (event) => {
    if (!motionAllowed || !hoverCapable) return;

    const element = sceneRef.current;
    if (!element) return;
    const bounds = element.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    pointerPositionRef.current = { x, y };

    if (pointerFrameRef.current) return;

    pointerFrameRef.current = requestAnimationFrame(() => {
      pointerFrameRef.current = 0;
      applySceneRotation(pointerPositionRef.current.x, pointerPositionRef.current.y);
    });
  };

  const resetPointer = () => {
    if (!motionAllowed || !hoverCapable) return;

    cancelAnimationFrame(pointerFrameRef.current);
    pointerFrameRef.current = 0;
    const element = sceneRef.current;
    if (!element) return;
    applySceneRotation(0.5, 0.5);
  };

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="hero" id="hero">
      <div className="hero-backdrop">
        <div className="hero-noise"></div>
        <div className="hero-aurora aurora-left"></div>
        <div className="hero-aurora aurora-right"></div>
        <div className="hero-grid"></div>
      </div>

      <div className="hero-content container">
        <div className="hero-left">
          <div className="hero-badge animate-in">
            <span className="badge-dot"></span>
            <span>Ready to Work | Arun Prajapati</span>
          </div>

          <p className="hero-eyebrow animate-in animate-delay-1">Dedicated to data science, analytics, and insight-driven work.</p>

          <h1 className="hero-title animate-in animate-delay-1">
            I turn complex data
            <span className="hero-title-accent"> into clear business insight.</span>
          </h1>

          <div className="hero-role-line animate-in animate-delay-2">
            <span className="hero-intro">I am Arun, a</span>
            <span className="typed-role">{displayText}</span>
            <span className="cursor">|</span>
          </div>

          <p className="hero-desc animate-in animate-delay-2">
            I focus on dashboards, analytics, and machine learning that help people understand what matters fast.
            My goal is to build clean, reliable data work that feels professional, insightful, and ready for real-world impact.
          </p>

          <div className="hero-signals animate-in animate-delay-3">
            <span>Power BI Dashboards</span>
            <span>Python Analytics</span>
            <span>Machine Learning</span>
          </div>

          <div className="hero-metrics animate-in animate-delay-3">
            <div className="metric">
              <div className="metric-value">15<span className="metric-plus">+</span></div>
              <div className="metric-label">Data Projects</div>
              <div className="metric-bar"><div className="metric-bar-fill" style={{ width: '86%' }}></div></div>
            </div>
            <div className="metric">
              <div className="metric-value">96<span className="metric-plus">%</span></div>
              <div className="metric-label">Focus on Accuracy</div>
              <div className="metric-bar"><div className="metric-bar-fill" style={{ width: '92%' }}></div></div>
            </div>
            <div className="metric">
              <div className="metric-value">Ready</div>
              <div className="metric-label">To Work</div>
              <div className="metric-bar"><div className="metric-bar-fill" style={{ width: '100%' }}></div></div>
            </div>
          </div>

          <div className="hero-cta animate-in animate-delay-4">
            <button className="cta-primary" onClick={() => scrollTo('projects')}>
              Explore Projects
            </button>
            <button className="cta-secondary" onClick={() => scrollTo('contact')}>
              Contact Arun
            </button>
          </div>
        </div>

        <div
          className="hero-right animate-in animate-delay-2"
          ref={sceneRef}
          onMouseMove={handlePointerMove}
          onMouseLeave={resetPointer}
        >
          <div className="scene-halo"></div>
          <div className="scene-ring ring-one"></div>

          <div className="hero-scene">
            <div className="analytics-card">
              <div className="analytics-header">
                <div>
                  <p className="analytics-overline">Analytics Dashboard</p>
                  <h3 className="analytics-title">Arun&apos;s Data Intelligence Panel</h3>
                </div>
                <div className="analytics-score">
                  <span>Availability</span>
                  <strong>Ready</strong>
                </div>
              </div>

              <canvas ref={chartRef} className="analytics-chart"></canvas>

              <div className="analytics-kpis">
                <div className="kpi">
                  <span className="kpi-label">Dashboards</span>
                  <strong className="kpi-value">Clear</strong>
                </div>
                <div className="kpi">
                  <span className="kpi-label">Analysis</span>
                  <strong className="kpi-value">Practical</strong>
                </div>
                <div className="kpi">
                  <span className="kpi-label">ML</span>
                  <strong className="kpi-value">Applied</strong>
                </div>
              </div>
            </div>

            <div className="insight-card insight-card-bottom">
              <p className="insight-label">Specialist Lens</p>
              <h4>One focused profile: analytics, dashboards, and machine learning.</h4>
              <div className="radar">
                <div className="radar-core"></div>
                {radarPoints.map((point) => (
                  <span
                    key={point.label}
                    className="radar-node"
                    style={{
                      '--angle': `${point.angle}deg`,
                      '--distance': `${point.distance}px`,
                    }}
                  >
                    {point.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <button className="hero-scroll" onClick={() => scrollTo('about')}>
        <span>Scroll to discover</span>
        <div className="scroll-line"></div>
      </button>
    </section>
  );
};

export default Hero;
