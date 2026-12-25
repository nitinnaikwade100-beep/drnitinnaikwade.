import { Suspense, useEffect, useRef } from 'react';
import { Route, Routes, useLocation } from 'react-router';
import { routes, notFoundRoute, metaForPath } from './routes';
import { Navbar, Footer, MobileBottomBar, WhatsAppFloat } from './components/layout';

function ScrollAndMeta() {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    const meta = metaForPath(location.pathname);
    document.title = meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', meta.description);

    // Heading underline sweep + image clip reveal (armed client-side only,
    // so prerendered/no-JS content is always fully visible).
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>('.fx-heading, .fx-img'));
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
            entry.target.classList.add('fx-in');
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -24px 0px' },
    );
    // Wait a tick so lazy route content is mounted before arming.
    const timer = window.setTimeout(() => {
      for (const el of document.querySelectorAll<HTMLElement>('.fx-heading, .fx-img')) {
        if (el.classList.contains('fx-img') && el.getBoundingClientRect().top >= window.innerHeight * 0.92) {
          el.classList.add('fx-armed');
        }
        io.observe(el);
      }
    }, 60);
    return () => {
      window.clearTimeout(timer);
      io.disconnect();
      void els;
    };
  }, [location.pathname]);
  return null;
}

function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        el.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] z-[60] origin-left scale-x-0 bg-gradient-to-r from-teal-brand via-teal-300 to-cyan-400 pointer-events-none"
    />
  );
}

export default function App() {
  const location = useLocation();
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <ScrollAndMeta />
      <ScrollProgress />
      <Navbar />
      <main key={location.pathname} className="grow page-in">
        <Suspense fallback={<div className="py-24 text-center text-muted">Loading…</div>}>
          <Routes>
            {routes.map((route) => (
              <Route key={route.path} path={route.path} element={<route.component />} />
            ))}
            <Route path="*" element={<notFoundRoute.component />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <MobileBottomBar />
      <WhatsAppFloat />
    </div>
  );
}
