import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, CalendarCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import { doctors, type DoctorId } from '../data/site';
import { SpinBadge } from './effects';

/**
 * Two-slide doctor showcase for the hero: Dr. Nitin / Dr. Ashvini,
 * each slide = portrait + name + title + specialty chips + CTAs.
 * Auto-advances every 4.5s (touch included); pauses while hovered with a
 * real mouse, while keyboard-focused, while touched, and for ~3s after a
 * touch ends; no auto-advance under prefers-reduced-motion.
 * Both slides are in the prerendered HTML (SEO + no-JS friendly).
 */

interface HeroSlide {
  id: DoctorId;
  chip: string;
  qualifications: string;
  specialties: string[];
}

const SLIDES: HeroSlide[] = [
  {
    id: 'nitin',
    chip: 'Stroke & Thrombectomy',
    qualifications: 'MBBS, MS, DNB, MCh (Neurosurgery) · SNVI Fellowship',
    specialties: ['Endovascular intervention', 'Stroke & thrombectomy', 'Brain aneurysm', 'Brain tumour', 'Spine'],
  },
  {
    id: 'ashvini',
    chip: 'Cerebrovascular Surgery',
    qualifications: 'MBBS, MS, DNB, MCh (Neurosurgery)',
    specialties: ['Cerebrovascular surgery', 'Epilepsy surgery', 'Paediatric neurosurgery', 'Microvascular neurosurgery'],
  },
];

const AUTOPLAY_MS = 4500;
const TOUCH_RESUME_MS = 3000;

export function HeroDoctorSlider() {
  const [index, setIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const touchY = useRef<number | null>(null);
  // Pause bookkeeping in refs so synthetic mouse/focus events after a tap
  // can never cancel a touch pause or stop autoplay for good.
  const hoverPause = useRef(false);
  const focusPause = useRef(false);
  const resumeAt = useRef(0);
  const lastAdvance = useRef(0);
  const onScreen = useRef(true);

  const go = useCallback((next: number) => {
    lastAdvance.current = Date.now();
    setIndex(((next % SLIDES.length) + SLIDES.length) % SLIDES.length);
  }, []);

  // Manual navigation gets a full interval before autoplay resumes.
  const manual = useCallback(
    (next: number) => {
      resumeAt.current = Date.now() + AUTOPLAY_MS;
      go(next);
    },
    [go],
  );

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    lastAdvance.current = Date.now();
    // Frequent tick + elapsed check: after a touch pause ends, the next
    // slide comes promptly instead of waiting out a fresh interval.
    const timer = window.setInterval(() => {
      if (document.hidden || !onScreen.current) return;
      if (hoverPause.current || focusPause.current) return;
      const now = Date.now();
      if (now < resumeAt.current) return;
      if (now - lastAdvance.current < AUTOPLAY_MS) return;
      lastAdvance.current = now;
      setIndex((i) => (i + 1) % SLIDES.length);
    }, 400);
    return () => window.clearInterval(timer);
  }, []);

  // Don't advance (or burn cycles) while the hero is scrolled away.
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        onScreen.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const finePointer = () => window.matchMedia('(pointer: fine)').matches;

  return (
    <div
      ref={rootRef}
      className="parallax-2 relative w-full max-w-md mx-auto lg:max-w-lg"
      role="region"
      aria-roledescription="carousel"
      aria-label="Our neurosurgeons"
      onMouseEnter={() => {
        if (finePointer()) hoverPause.current = true;
      }}
      onMouseLeave={() => {
        hoverPause.current = false;
      }}
      onFocus={(e) => {
        // Pause for keyboard users only — a tap that focuses a dot/arrow
        // must not stop the auto-slide.
        if ((e.target as HTMLElement).matches(':focus-visible')) focusPause.current = true;
      }}
      onBlur={() => {
        focusPause.current = false;
      }}
      onTouchStart={(e) => {
        resumeAt.current = Date.now() + 60_000;
        touchX.current = e.touches[0].clientX;
        touchY.current = e.touches[0].clientY;
      }}
      onTouchEnd={(e) => {
        if (touchX.current !== null && touchY.current !== null) {
          const dx = e.changedTouches[0].clientX - touchX.current;
          const dy = e.changedTouches[0].clientY - touchY.current;
          if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
            go(index + (dx < 0 ? 1 : -1));
          }
          touchX.current = null;
          touchY.current = null;
        }
        resumeAt.current = Date.now() + TOUCH_RESUME_MS;
      }}
      onTouchCancel={() => {
        touchX.current = null;
        touchY.current = null;
        resumeAt.current = Date.now() + TOUCH_RESUME_MS;
      }}
    >
      <div className="overflow-hidden rounded-3xl shadow-2xl shadow-black/40 [touch-action:pan-y]">
        <div
          className="hero-slide-track flex"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {SLIDES.map((slide, i) => {
            const doc = doctors.find((d) => d.id === slide.id) ?? doctors[0];
            const active = i === index;
            return (
              <article
                key={slide.id}
                className="relative w-full shrink-0"
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${SLIDES.length}: ${doc.name}`}
                aria-hidden={!active}
                // @ts-expect-error inert is valid HTML; React types lag
                inert={!active ? '' : undefined}
              >
                <img
                  src={doc.photo}
                  srcSet={`${doc.photoSmall} 640w, ${doc.photo} 1086w`}
                  sizes="(max-width: 1023px) 92vw, 512px"
                  alt={doc.photoAlt}
                  width={900}
                  height={1125}
                  fetchPriority={i === 0 ? 'high' : 'low'}
                  className="w-full aspect-[10/13] sm:aspect-[4/5] object-cover object-top"
                />
                <span className="floaty absolute left-4 top-4 z-10 inline-flex items-center gap-2 rounded-full bg-navy-950/55 backdrop-blur-md border border-white/25 px-3.5 py-1.5 sm:px-4 sm:py-2 text-[13px] sm:text-sm font-semibold text-white shadow-lg">
                  <span className="w-2 h-2 rounded-full bg-teal-300 animate-pulse" aria-hidden /> {slide.chip}
                </span>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/95 via-navy-950/75 to-transparent px-5 pb-5 pt-10 sm:px-6 sm:pb-6 sm:pt-20">
                  <h2 className="font-serif text-[22px] sm:text-3xl font-semibold text-white leading-tight">
                    <Link to={doc.path} className="inline-block py-1.5 -my-1.5 hover:text-teal-300">{doc.name}</Link>
                  </h2>
                  <p className="mt-1 font-medium text-teal-300 text-sm sm:text-base">
                    {slide.id === 'nitin' ? doc.title : 'Neurosurgeon'}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-navy-100">{slide.qualifications}</p>
                  <ul className="mt-2.5 flex flex-wrap gap-1.5" aria-label={`${doc.shortName} specialties`}>
                    {slide.specialties.map((s) => (
                      <li key={s} className="rounded-full bg-white/10 border border-white/20 px-2.5 py-1 sm:px-3 text-[11px] sm:text-[13px] font-medium text-white">
                        {s}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 flex flex-nowrap gap-2.5">
                    <Link
                      to={doc.path}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white text-navy-900 font-semibold text-[15px] sm:text-base px-4 sm:px-5 py-2.5 min-h-[48px] hover:bg-navy-50 transition-colors"
                    >
                      View Profile <ArrowRight className="w-4 h-4" aria-hidden />
                    </Link>
                    <Link
                      to={`/book-appointment?doctor=${slide.id}`}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-teal-brand text-white font-semibold text-[15px] sm:text-base px-4 sm:px-5 py-2.5 min-h-[48px] hover:bg-teal-dark transition-colors"
                    >
                      <CalendarCheck className="w-4 h-4" aria-hidden /> Book Consultation
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Controls — every target at least 44px tall for thumbs */}
      <div className="mt-3 flex items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => manual(index - 1)}
          aria-label="Previous doctor"
          className="flex items-center justify-center w-11 h-11 rounded-full border border-white/25 text-white hover:bg-white/10 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" aria-hidden />
        </button>
        <div className="flex items-center">
          {SLIDES.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => manual(i)}
              aria-label={`Show ${doctors.find((d) => d.id === slide.id)?.name ?? slide.id}`}
              aria-current={i === index}
              className="flex h-11 min-w-[44px] items-center justify-center px-1"
            >
              <span
                aria-hidden
                className={`h-2.5 rounded-full transition-all duration-500 ${i === index ? 'w-9 bg-teal-300' : 'w-2.5 bg-white/35'}`}
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => manual(index + 1)}
          aria-label="Next doctor"
          className="flex items-center justify-center w-11 h-11 rounded-full border border-white/25 text-white hover:bg-white/10 transition-colors"
        >
          <ChevronRight className="w-5 h-5" aria-hidden />
        </button>
      </div>

      <div className="parallax-3 absolute -left-16 top-14 z-10 hidden xl:block pointer-events-none">
        <SpinBadge className="w-28 h-28 rounded-full bg-navy-900/70 backdrop-blur-md border border-white/15 shadow-2xl" />
      </div>
    </div>
  );
}
