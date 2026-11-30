import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react';

/**
 * 60fps GPU-composited Neural Mesh Canvas.
 * Runs completely outside React state via requestAnimationFrame.
 */
export function NeuralCanvas({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const count = Math.max(28, Math.min(72, Math.floor(width / 22)));
    const maxDist = 135;
    const nodes = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.55,
      vy: (Math.random() - 0.5) * 0.55,
      isThreat: idx % 9 === 0,
    }));

    const mouse = { x: -9999, y: -9999, radius: 170 };
    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseleave', onLeave);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const p = nodes[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.isThreat ? 2 : 1.5, 0, Math.PI * 2);
        ctx.fillStyle = p.isThreat ? 'rgba(245, 158, 11, 0.7)' : 'rgba(16, 185, 129, 0.65)';
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const p2 = nodes[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.22;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle =
              p.isThreat || p2.isThreat
                ? `rgba(245, 158, 11, ${alpha * 0.85})`
                : `rgba(16, 185, 129, ${alpha})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }

        const mDist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (mDist < mouse.radius) {
          const mAlpha = (1 - mDist / mouse.radius) * 0.5;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(52, 211, 153, ${mAlpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className={`pointer-events-none ${className}`} />;
}

/**
 * Magnetic spring CTA wrapper (zero state re-renders on hover).
 */
export function MagneticButton({
  children,
  onClick,
  href,
  download,
  target,
  rel,
  className = '',
}: {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  download?: string;
  target?: string;
  rel?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * 0.24);
    y.set((e.clientY - (rect.top + rect.height / 2)) * 0.24);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.96 }}
      className="inline-block will-change-transform"
    >
      {href ? (
        <a href={href} download={download} target={target} rel={rel} className={className}>
          {children}
        </a>
      ) : (
        <button type="button" onClick={onClick} className={className}>
          {children}
        </button>
      )}
    </motion.div>
  );
}

/**
 * 60fps Mouse Spotlight & Border Glow Card using MotionTemplates.
 */
export function SpotlightCard({
  children,
  className = '',
  accent = 'emerald',
}: {
  children: React.ReactNode;
  className?: string;
  accent?: 'emerald' | 'amber';
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const glowColor = accent === 'amber' ? 'rgba(245, 158, 11, 0.16)' : 'rgba(16, 185, 129, 0.16)';
  const borderColor = accent === 'amber' ? 'rgba(245, 158, 11, 0.55)' : 'rgba(16, 185, 129, 0.55)';

  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, ${glowColor}, transparent 75%)`;
  const borderGlow = useMotionTemplate`radial-gradient(220px circle at ${mouseX}px ${mouseY}px, ${borderColor}, transparent 70%)`;

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={onMove}
      className={`group relative rounded-2xl p-[1px] bg-white/[0.08] overflow-hidden ${className}`}
    >
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: borderGlow }}
      />
      <div className="relative h-full w-full rounded-[15px] bg-[#090D0A] overflow-hidden">
        <motion.div
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: spotlight }}
        />
        <div className="relative z-10 h-full">{children}</div>
      </div>
    </div>
  );
}

/**
 * Kinetic cyber-decode text reveal.
 */
export function ScrambleText({ text, className = '' }: { text: string; className?: string }) {
  const [output, setOutput] = useState(text);
  const [tick, setTick] = useState(0);
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*';

  useEffect(() => {
    let frame = 0;
    const id = window.setInterval(() => {
      setOutput(
        text
          .split('')
          .map((ch, i) => {
            if (ch === ' ') return ' ';
            if (i < frame) return text[i];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join('')
      );
      frame += 0.6;
      if (frame >= text.length) {
        setOutput(text);
        window.clearInterval(id);
      }
    }, 24);

    return () => window.clearInterval(id);
  }, [text, tick]);

  return (
    <span onMouseEnter={() => setTick((t) => t + 1)} className={className}>
      {output}
    </span>
  );
}
