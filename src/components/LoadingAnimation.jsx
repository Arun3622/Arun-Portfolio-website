import { useState, useEffect, useRef } from 'react';
import './LoadingAnimation.css';

const LoadingAnimation = ({ onComplete }) => {
  const [phase, setPhase] = useState(0); // 0=chart, 1=text, 2=fadeout
  const [counter, setCounter] = useState(0);
  const canvasRef = useRef(null);
  const chartWrapRef = useRef(null);

  // Animated canvas chart
  useEffect(() => {
    const canvas = canvasRef.current;
    const chartWrap = chartWrapRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    let w = 560;
    let h = 260;

    const resizeCanvas = () => {
      const nextWidth = Math.min(chartWrap?.clientWidth ?? 560, 560);
      w = Math.max(260, Math.floor(nextWidth - 4));
      h = w < 360 ? 180 : 240;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = '100%';
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    let frame = 0;
    const totalFrames = 120;
    let animId;

    // Chart data points
    const dataPoints = [
      { x: 40, y: 220 }, { x: 90, y: 180 }, { x: 140, y: 200 },
      { x: 190, y: 140 }, { x: 240, y: 160 }, { x: 290, y: 100 },
      { x: 340, y: 130 }, { x: 390, y: 80 }, { x: 440, y: 110 },
      { x: 490, y: 60 }, { x: 540, y: 40 },
    ];

    // Bar chart data
    const bars = [
      { x: 40, h: 120 }, { x: 90, h: 80 }, { x: 140, h: 160 },
      { x: 190, h: 100 }, { x: 240, h: 140 }, { x: 290, h: 180 },
      { x: 340, h: 110 }, { x: 390, h: 150 }, { x: 440, h: 90 },
      { x: 490, h: 170 },
    ];

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const progress = Math.min(frame / totalFrames, 1);

      // Background grid
      ctx.strokeStyle = 'rgba(164, 72, 72, 0.07)';
      ctx.lineWidth = 1;
      for (let i = 0; i <= 6; i++) {
        const y = 30 + (i * 40);
        ctx.beginPath();
        ctx.moveTo(30, y);
        ctx.lineTo(560, y);
        ctx.stroke();
      }
      for (let i = 0; i <= 11; i++) {
        const x = 30 + (i * 50);
        ctx.beginPath();
        ctx.moveTo(x, 30);
        ctx.lineTo(x, 270);
        ctx.stroke();
      }

      // Axes
      ctx.strokeStyle = 'rgba(164, 72, 72, 0.22)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(30, 270);
      ctx.lineTo(570, 270);
      ctx.moveTo(30, 30);
      ctx.lineTo(30, 270);
      ctx.stroke();

      // Bar chart (draws first half)
      if (progress > 0) {
        const barProgress = Math.min(progress * 2, 1);
        const barEased = 1 - Math.pow(1 - barProgress, 3);
        bars.forEach((bar, i) => {
          const barDelay = i * 0.06;
          const barP = Math.max(0, Math.min((barEased - barDelay) / (1 - barDelay), 1));
          const currentH = bar.h * barP;
          
          const grad = ctx.createLinearGradient(0, 270 - currentH, 0, 270);
          grad.addColorStop(0, 'rgba(164, 72, 72, 0.28)');
          grad.addColorStop(1, 'rgba(164, 72, 72, 0.08)');
          ctx.fillStyle = grad;
          
          ctx.beginPath();
          ctx.roundRect(bar.x, 270 - currentH, 30, currentH, [4, 4, 0, 0]);
          ctx.fill();

          // Bar top highlight
          if (barP > 0.9) {
            ctx.fillStyle = 'rgba(164, 72, 72, 0.42)';
            ctx.beginPath();
            ctx.roundRect(bar.x, 270 - currentH, 30, 3, [4, 4, 0, 0]);
            ctx.fill();
          }
        });
      }

      // Line chart (draws second part)
      if (progress > 0.2) {
        const lineP = Math.min((progress - 0.2) / 0.6, 1);
        const lineEased = 1 - Math.pow(1 - lineP, 3);
        const pointCount = Math.floor(lineEased * dataPoints.length);

        // Area fill
        if (pointCount > 1) {
          ctx.beginPath();
          ctx.moveTo(dataPoints[0].x, 270);
          for (let i = 0; i <= pointCount && i < dataPoints.length; i++) {
            if (i === pointCount && i < dataPoints.length) {
              const frac = (lineEased * dataPoints.length) - pointCount;
              const prev = dataPoints[Math.max(0, i - 1)];
              const next = dataPoints[i];
              ctx.lineTo(prev.x + (next.x - prev.x) * frac, prev.y + (next.y - prev.y) * frac);
            } else {
              ctx.lineTo(dataPoints[i].x, dataPoints[i].y);
            }
          }
          const lastX = pointCount < dataPoints.length
            ? dataPoints[Math.max(0, pointCount - 1)].x
            : dataPoints[dataPoints.length - 1].x;
          ctx.lineTo(lastX, 270);
          ctx.closePath();
          const areaGrad = ctx.createLinearGradient(0, 40, 0, 270);
          areaGrad.addColorStop(0, 'rgba(164, 72, 72, 0.16)');
          areaGrad.addColorStop(1, 'rgba(164, 72, 72, 0.01)');
          ctx.fillStyle = areaGrad;
          ctx.fill();
        }

        // Line stroke
        if (pointCount > 0) {
          ctx.beginPath();
          ctx.moveTo(dataPoints[0].x, dataPoints[0].y);
          for (let i = 1; i <= pointCount && i < dataPoints.length; i++) {
            ctx.lineTo(dataPoints[i].x, dataPoints[i].y);
          }
          ctx.strokeStyle = '#a44848';
          ctx.lineWidth = 2.5;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.stroke();

          // Dots
          for (let i = 0; i <= pointCount && i < dataPoints.length; i++) {
            ctx.beginPath();
            ctx.arc(dataPoints[i].x, dataPoints[i].y, 4, 0, Math.PI * 2);
            ctx.fillStyle = '#a44848';
            ctx.fill();
            ctx.beginPath();
            ctx.arc(dataPoints[i].x, dataPoints[i].y, 7, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(164, 72, 72, 0.25)';
            ctx.lineWidth = 1.5;
            ctx.stroke();
          }
        }
      }

      // Pie chart (small, top-right)
      if (progress > 0.4) {
        const pieP = Math.min((progress - 0.4) / 0.4, 1);
        const pieEased = 1 - Math.pow(1 - pieP, 3);
        const cx = 520, cy = 70, r = 30;
        const slices = [
          { pct: 0.35, color: 'rgba(164, 72, 72, 0.62)' },
          { pct: 0.25, color: 'rgba(196, 124, 104, 0.52)' },
          { pct: 0.20, color: 'rgba(213, 139, 131, 0.4)' },
          { pct: 0.20, color: 'rgba(255, 243, 240, 0.35)' },
        ];
        let startAngle = -Math.PI / 2;
        slices.forEach(slice => {
          const sliceAngle = slice.pct * Math.PI * 2 * pieEased;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.arc(cx, cy, r, startAngle, startAngle + sliceAngle);
          ctx.closePath();
          ctx.fillStyle = slice.color;
          ctx.fill();
          startAngle += sliceAngle;
        });
      }

      frame++;

      if (frame <= totalFrames + 20) {
        animId = requestAnimationFrame(draw);
      }
    };

    resizeCanvas();
    draw();
    window.addEventListener('resize', resizeCanvas);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  // Counter animation
  useEffect(() => {
    let count = 0;
    const interval = setInterval(() => {
      count += 1;
      setCounter(count);
      if (count >= 100) {
        clearInterval(interval);
        setPhase(1);
        setTimeout(() => setPhase(2), 240);
        setTimeout(() => onComplete(), 560);
      }
    }, 18);
    return () => clearInterval(interval);
  }, [onComplete]);

  // Phase labels
  const getStatusText = () => {
    if (counter < 20) return 'Loading portfolio signal...';
    if (counter < 40) return 'Arranging analytics layers...';
    if (counter < 60) return 'Building dashboard motion...';
    if (counter < 80) return 'Shaping data scientist profile...';
    if (counter < 95) return 'Preparing final experience...';
    return 'Ready to work.';
  };

  return (
    <div
      className={`loading-screen ${phase === 2 ? 'fade-out' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading Arun Prajapati portfolio"
    >
      <div className="loading-grid"></div>
      <div className="loading-orbit orbit-one"></div>
      <div className="loading-orbit orbit-two"></div>
      <div className="loading-glow glow-left"></div>
      <div className="loading-glow glow-right"></div>

      <div className="loading-content">
        <div className="loading-logo">
          <div className="loading-logo-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 3v18h18" />
              <path d="M7 16l4-8 4 5 4-10" />
            </svg>
          </div>
          <span className="loading-logo-text">Arun<span>.</span></span>
        </div>

        <div className="loading-intro">
          <span className="loading-tag">Data Science Portfolio</span>
          <h2>Clear data thinking, presented simply.</h2>
        </div>

        <div className="loading-chart-wrap" ref={chartWrapRef}>
          <canvas ref={canvasRef} className="loading-canvas"></canvas>
        </div>

        <div className="loading-progress-area">
          <div className="loading-status">
            <span className="status-text">{getStatusText()}</span>
            <span className="status-pct">{counter}%</span>
          </div>
          <div className="loading-bar">
            <div className="loading-bar-fill" style={{ width: `${counter}%` }}>
              <div className="loading-bar-glow"></div>
            </div>
          </div>
        </div>

        <div className="loading-metrics" aria-hidden="true">
          <div className="lm-item">
            <div className="lm-value">{Math.floor(counter * 1.5)}</div>
            <div className="lm-label">Signals</div>
          </div>
          <div className="lm-divider"></div>
          <div className="lm-item">
            <div className="lm-value">{Math.floor(counter * 0.12)}</div>
            <div className="lm-label">Models</div>
          </div>
          <div className="lm-divider"></div>
          <div className="lm-item">
            <div className="lm-value">{Math.min(Math.floor(counter * 0.96 + 4), 100)}%</div>
            <div className="lm-label">Clarity</div>
          </div>
          <div className="lm-divider"></div>
          <div className="lm-item">
            <div className="lm-value">{Math.floor(counter * 0.24)}</div>
            <div className="lm-label">Insights</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingAnimation;
