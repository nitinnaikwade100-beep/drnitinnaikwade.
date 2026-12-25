import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, CalendarCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import { doctors, type DoctorId } from '../data/site';
import { SpinBadge } from './effects';

/**
 * Two-slide doctor showcase for the hero: Dr. Nitin / Dr. Ashvini,
 * each slide = portrait + name + title + specialty chips + CTAs.
 * Auto-advances every 5s; pauses on hover/focus/touch and when the
 * tab is hidden; no auto-advance under prefers-reduced-motion.
 * Both slides are in the prerendered HTML (SEO + no-JS friendly).
 */

interface HeroSlide {
  id: DoctorId;
  chip: string;
  specialties: string[];
}

const SLIDES: HeroSlide[] = [
  {
    id: 'nitin',
    chip: 'Stroke & Thrombectomy',
    specialties: ['Endovascular intervention', 'Stroke & thrombectomy', 'Brain aneurysm', 'Brain tumour', 'Spine'],
  },
  {
    id: 'ashvini',
    chip: 'Cerebrovascular Surgery',
    specialties: ['Cerebrovascular surgery', 'Epilepsy surgery', 'Paediatric neurosurgery', 'Microvascular neurosurgery'],
  },
];

const AUTOPLAY_MS = 5000;

export function HeroDoctorSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);

  const go = useCallback((next: number) => {
    setIndex(((next % SLIDES.length) + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % SLIDES.length);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [paused, index]);

  return (
    <div
      className="parallax-2 relative w-full max-w-md mx-auto lg:max-w-lg"
      role="region"
      aria-roledescription="carousel"
      aria-label="Our neurosurgeons"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(e) => {
        setPaused(true);
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchX.current !== null) {
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 48) go(index + (dx < 0 ? 1 : -1));
          touchX.current = null;
        }
        window.setTimeout(() => setPaused(false), 4000);
      }}
    >
      <div className="overflow-hidden rounded-3xl shadow-2xl shadow-black/40">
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
                  alt={doc.photoAlt}
                  width={900}
                  height={1125}
                  fetchPriority={i === 0 ? 'high' : 'low'}
                  className="w-full aspect-[5/8] min-[480px]:aspect-[4/5] object-cover object-top"
                />
                <span className="floaty absolute left-4 top-4 z-10 inline-flex items-center gap-2 rounded-full bg-navy-950/55 backdrop-blur-md border border-white/25 px-4 py-2 text-sm font-semibold text-white shadow-lg">
                  <span className="w-2 h-2 rounded-full bg-teal-300 animate-pulse" aria-hidden /> {slide.chip}
                </span>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/95 via-navy-950/75 to-transparent px-6 pb-6 pt-20">
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white leading-tight">
                    <Link to={doc.path} className="hover:text-teal-300">{doc.name}</Link>
                  </h2>
                  <p className="mt-1 font-medium text-teal-300">
                    {slide.id === 'nitin' ? doc.title : 'Neurosurgeon'}
                  </p>
                  <p className="mt-1 text-sm text-navy-100">{doc.qualifications}</p>
                  <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={`${doc.shortName} specialties`}>
                    {slide.specialties.map((s) => (
                      <li key={s} className="rounded-full bg-white/10 border border-white/20 px-3 py-1 text-[13px] font-medium text-white">
                        {s}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <Link
                      to={doc.path}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white text-navy-900 font-semibold px-5 py-2.5 min-h-[44px] hover:bg-navy-50 transition-colors"
                    >
                      View Profile <ArrowRight className="w-4 h-4" aria-hidden />
                    </Link>
                    <Link
                      to={`/book-appointment?doctor=${slide.id}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-teal-brand text-white font-semibold px-5 py-2.5 min-h-[44px] hover:bg-teal-dark transition-colors"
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

      {/* Controls */}
      <div className="mt-5 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label="Previous doctor"
          className="flex items-center justify-center w-11 h-11 rounded-full border border-white/25 text-white hover:bg-white/10 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" aria-hidden />
        </button>
        <div className="flex items-center gap-2">
          {SLIDES.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show ${doctors.find((d) => d.id === slide.id)?.name ?? slide.id}`}
              aria-current={i === index}
              className={`h-2.5 rounded-full transition-all duration-500 ${i === index ? 'w-9 bg-teal-300' : 'w-2.5 bg-white/35 hover:bg-white/60'}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(index + 1)}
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
