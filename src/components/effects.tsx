import { useEffect, useRef, type ReactNode } from 'react';

/**
 * Scroll-triggered reveal. Content is fully visible in prerendered HTML and
 * without JS; the hidden state is only applied client-side to elements that
 * start below the viewport, and never when the user prefers reduced motion.
 */
export function Reveal({
  children,
  delay = 0,
  className = '',
  variant = 'up',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  variant?: 'up' | 'left' | 'right' | 'zoom';
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) return; // already in view: no animation needed
    el.classList.add('reveal-hidden');
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Reveal when it enters, or if a fast fling already carried it
          // above the viewport between frames — never leave content hidden.
          if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
            el.classList.add('reveal-visible');
            io.disconnect();
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal reveal-${variant} ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </div>
  );
}

/**
 * Lightweight animated vessel-network canvas for the hero background.
 * Pure 2D canvas (no WebGL/three.js), pauses off-screen, respects
 * prefers-reduced-motion, caps devicePixelRatio for performance.
 */
export function VesselCanvas({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let running = true;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    interface Node { x: number; y: number; vx: number; vy: number; r: number }
    let nodes: Node[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(64, Math.max(28, Math.round((w * h) / 26000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: 1 + Math.random() * 1.8,
      }));
    };

    const LINK = 130;
    const draw = () => {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      }
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK * LINK) {
            const alpha = (1 - Math.sqrt(d2) / LINK) * 0.28;
            ctx.strokeStyle = `rgba(45, 212, 191, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      for (const n of nodes) {
        ctx.fillStyle = 'rgba(94, 234, 212, 0.75)';
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    resize();
    draw();

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true;
        if (visible && !running) {
          running = true;
          draw();
        } else if (!visible) {
          running = false;
          cancelAnimationFrame(raf);
        }
      },
      { threshold: 0 },
    );
    io.observe(canvas);
    window.addEventListener('resize', resize);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}

/**
 * Hero wrapper with desktop mouse-move parallax. Sets --mx/--my (-1..1) CSS
 * vars; children opt in via .parallax-1/2/3 classes. No-op on touch devices
 * and for reduced-motion users.
 */
export function HeroParallax({ className = '', children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const raf = useRef(0);

  const onMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const mx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const my = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      el.style.setProperty('--mx', mx.toFixed(3));
      el.style.setProperty('--my', my.toFixed(3));
    });
  };

  return (
    <section ref={ref} className={className} onMouseMove={onMouseMove}>
      {children}
    </section>
  );
}

/** Subtle 3D tilt on desktop hover (transform only, pointer:fine only). */
export function Tilt({ className = '', children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  const onMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -7;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 7;
    el.style.transition = 'transform 0.12s ease-out';
    el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
  };
  const onMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transition = 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)';
    el.style.transform = '';
  };

  return (
    <div ref={ref} className={className} onMouseMove={onMouseMove} onMouseLeave={onMouseLeave}>
      {children}
    </div>
  );
}

/** Scrolling specialty ticker. Pauses on hover/focus; static if reduced motion. */
export function Marquee({ items, label }: { items: string[]; label: string }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="marquee-row">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-6 pr-6 whitespace-nowrap">
          <span>{item}</span>
          <span aria-hidden className="text-teal-300">✦</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee" role="region" aria-label={label}>
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

/** Animated ECG/pulse line (decorative). */
export function PulseLine({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 36" fill="none" aria-hidden="true" className={className} preserveAspectRatio="none">
      <path
        className="pulse-path"
        d="M0 18 H70 L84 18 L94 6 L106 30 L114 18 H170 L184 18 L194 4 L208 32 L216 18 H320"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Slow-rotating circular brand badge (decorative). */
export function SpinBadge({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`spin-badge ${className}`}>
      <svg viewBox="0 0 120 120" className="spin-slow w-full h-full">
        <defs>
          <path id="badge-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <text className="fill-teal-200" fontSize="10.5" fontWeight="700" letterSpacing="2.6">
          <textPath href="#badge-circle">360 BRAIN &amp; SPINE • TWO EXPERTS • ONE TEAM •</textPath>
        </text>
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-serif font-bold text-white text-xl">360</span>
    </div>
  );
}

/** Count-up for verified small numbers; final value is prerendered. */
export function CountUp({ end, suffix = '' }: { end: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / 900);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = `${Math.round(end * eased)}${suffix}`;
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [end, suffix]);
  return (
    <span ref={ref}>
      {end}
      {suffix}
    </span>
  );
}
