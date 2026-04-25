import { useEffect, useRef } from 'react';

const getParticleCount = (width, height, hoverCapable) => {
  const densityBase = hoverCapable ? 22000 : 32000;
  const cap = hoverCapable ? 54 : 24;
  return Math.max(12, Math.min(Math.floor((width * height) / densityBase), cap));
};

const createParticle = (width, height) => ({
  x: Math.random() * width,
  y: Math.random() * height,
  radius: Math.random() * 2 + 0.6,
  depth: Math.random() * 0.85 + 0.25,
  speedX: (Math.random() - 0.5) * 0.22,
  speedY: (Math.random() - 0.5) * 0.16,
});

const ParticleBackground = () => {
  const canvasRef = useRef(null);
  const prefersReducedMotion = typeof window !== 'undefined'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const context = canvas.getContext('2d');
    const hoverCapable = window.matchMedia('(hover: hover)').matches;
    let animationId;
    let particles = [];
    let viewport = { width: window.innerWidth, height: window.innerHeight };
    let pointer = { x: viewport.width / 2, y: viewport.height / 2 };

    const syncParticlesToViewport = (nextWidth, nextHeight) => {
      const targetCount = getParticleCount(nextWidth, nextHeight, hoverCapable);

      if (!particles.length) {
        particles = Array.from({ length: targetCount }, () => createParticle(nextWidth, nextHeight));
        viewport = { width: nextWidth, height: nextHeight };
        return;
      }

      const scaledParticles = particles
        .slice(0, targetCount)
        .map((particle) => ({
          ...particle,
          x: (particle.x / viewport.width) * nextWidth,
          y: (particle.y / viewport.height) * nextHeight,
        }));

      while (scaledParticles.length < targetCount) {
        scaledParticles.push(createParticle(nextWidth, nextHeight));
      }

      particles = scaledParticles;
      viewport = { width: nextWidth, height: nextHeight };
    };

    const resize = () => {
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = nextWidth * dpr;
      canvas.height = nextHeight * dpr;
      canvas.style.width = `${nextWidth}px`;
      canvas.style.height = `${nextHeight}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      syncParticlesToViewport(nextWidth, nextHeight);
    };

    const handlePointerMove = (event) => {
      pointer = { x: event.clientX, y: event.clientY };
    };

    const draw = () => {
      const drawConnections = hoverCapable && viewport.width >= 960;
      context.clearRect(0, 0, viewport.width, viewport.height);

      const glow = context.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 220);
      glow.addColorStop(0, 'rgba(164, 72, 72, 0.06)');
      glow.addColorStop(1, 'rgba(164, 72, 72, 0)');
      context.fillStyle = glow;
      context.fillRect(0, 0, viewport.width, viewport.height);

      particles.forEach((particle, index) => {
        particle.x += particle.speedX * particle.depth;
        particle.y += particle.speedY * particle.depth;

        if (particle.x < -20) particle.x = viewport.width + 20;
        if (particle.x > viewport.width + 20) particle.x = -20;
        if (particle.y < -20) particle.y = viewport.height + 20;
        if (particle.y > viewport.height + 20) particle.y = -20;

        const offsetX = hoverCapable ? (pointer.x - viewport.width / 2) * 0.006 * particle.depth : 0;
        const offsetY = hoverCapable ? (pointer.y - viewport.height / 2) * 0.006 * particle.depth : 0;
        const drawX = particle.x + offsetX;
        const drawY = particle.y + offsetY;

        context.beginPath();
        context.arc(drawX, drawY, particle.radius * particle.depth, 0, Math.PI * 2);
        context.fillStyle = particle.depth > 0.75
          ? 'rgba(196, 124, 104, 0.14)'
          : 'rgba(164, 72, 72, 0.1)';
        context.fill();

        if (!drawConnections) return;

        for (let compareIndex = index + 1; compareIndex < particles.length; compareIndex += 1) {
          const compare = particles[compareIndex];
          const compareDrawX = compare.x + offsetX;
          const compareDrawY = compare.y + offsetY;
          const dx = drawX - compareDrawX;
          const dy = drawY - compareDrawY;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 120) {
            const opacity = (1 - distance / 120) * 0.045 * Math.min(particle.depth, compare.depth);
            context.beginPath();
            context.moveTo(drawX, drawY);
            context.lineTo(compareDrawX, compareDrawY);
            context.strokeStyle = `rgba(164, 72, 72, ${opacity})`;
            context.lineWidth = 0.8;
            context.stroke();
          }
        }
      });

      animationId = requestAnimationFrame(draw);
    };

    resize();
    draw();

    window.addEventListener('resize', resize);
    if (hoverCapable) {
      window.addEventListener('pointermove', handlePointerMove);
    }

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      if (hoverCapable) {
        window.removeEventListener('pointermove', handlePointerMove);
      }
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
        opacity: 0.8,
      }}
    />
  );
};

export default ParticleBackground;
