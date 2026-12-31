import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import {
  AlertTriangle,
  ArrowUpRight,
  CalendarCheck,
  ChevronDown,
  ChevronRight,
  Facebook,
  Instagram,
  Linkedin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { brand, clinic, doctor, doctors, navLinks, conditions, EMERGENCY_TEXT, DISCLAIMER, SITE_URL } from '../data/site';
import { Reveal } from './effects';

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function breadcrumbSchema(items: { label: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.label,
      item: `${SITE_URL}${item.path === '/' ? '/' : item.path}`,
    })),
  };
}

export function Breadcrumbs({ items, dark = false }: { items: { label: string; path: string }[]; dark?: boolean }) {
  return (
    <>
      <JsonLd data={breadcrumbSchema(items)} />
      <nav aria-label="Breadcrumb" className={`text-sm mb-6 ${dark ? "text-navy-100" : "text-muted"}`}>
        <ol className="flex flex-wrap items-center gap-1">
          {items.map((item, i) => (
            <li key={item.path} className="flex items-center gap-1">
              {i > 0 && <ChevronRight className="w-4 h-4 text-slate-400" aria-hidden />}
              {i === items.length - 1 ? (
                <span aria-current="page" className={`font-medium ${dark ? "text-white" : "text-navy-900"}`}>{item.label}</span>
              ) : (
                <Link to={item.path} className="inline-flex items-center min-h-[40px] py-2 -my-2 hover:text-teal-dark underline-offset-4 hover:underline">
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

export function EmergencyBanner({ compact = false }: { compact?: boolean }) {
  return (
    <div role="alert" className="bg-red-50 border border-red-200 rounded-2xl px-5 py-4 flex gap-3">
      <AlertTriangle className="w-6 h-6 text-red-600 shrink-0 mt-0.5" aria-hidden />
      <p className={`text-red-900 ${compact ? 'text-[15px]' : ''}`}>
        <strong className="font-semibold">Emergency? </strong>
        {EMERGENCY_TEXT}
      </p>
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  dark = false,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  dark?: boolean;
}) {
  return (
    <Reveal>
    <div className="fx-heading max-w-3xl mb-10 sm:mb-12">
      {eyebrow && (
        <p className={`text-sm font-semibold tracking-[0.14em] uppercase mb-3 ${dark ? 'text-teal-300' : 'text-teal-brand'}`}>
          {eyebrow}
        </p>
      )}
      <h2 className={`text-3xl sm:text-4xl lg:text-[2.75rem] leading-tight font-semibold ${dark ? 'text-white' : ''}`}>
        {title}
      </h2>
      {intro && <p className={`mt-4 text-lg ${dark ? 'text-navy-100' : 'text-muted'}`}>{intro}</p>}
    </div>
    </Reveal>
  );
}

export function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-line border-y border-line">
      {faqs.map((faq, i) => (
        <div key={faq.q}>
          <h3 className="font-sans">
            <button
              type="button"
              aria-expanded={open === i}
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between gap-4 text-left py-5 min-h-[56px] font-semibold text-navy-900 text-[17px]"
            >
              {faq.q}
              <ChevronDown
                className={`w-5 h-5 shrink-0 text-teal-brand transition-transform ${open === i ? 'rotate-180' : ''}`}
                aria-hidden
              />
            </button>
          </h3>
          {open === i && <p className="pb-6 text-muted pr-8">{faq.a}</p>}
        </div>
      ))}
    </div>
  );
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function CtaBand({
  title = 'Your Brain and Spine Health Deserve Expert Attention.',
  text = 'Book an in-person appointment in Mumbai or a video consultation from anywhere in India. Video consultations are by prior appointment, daily 7–10 PM.',
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-navy-900">
      <Reveal>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20 text-center">
        <h2 className="text-3xl sm:text-4xl font-semibold text-white max-w-3xl mx-auto leading-tight">{title}</h2>
        <p className="mt-4 text-navy-100 text-lg max-w-2xl mx-auto">{text}</p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/book-appointment"
            className="inline-flex items-center justify-center gap-2 bg-teal-brand hover:bg-teal-dark text-white font-semibold px-7 py-4 rounded-full min-h-[56px] transition-colors"
          >
            <CalendarCheck className="w-5 h-5" aria-hidden /> Book an Appointment
          </Link>
          <Link
            to="/video-consultation"
            className="inline-flex items-center justify-center gap-2 bg-white text-navy-900 hover:bg-navy-50 font-semibold px-7 py-4 rounded-full min-h-[56px] transition-colors"
          >
            Online Video Consultation
          </Link>
        </div>
      </div>
      </Reveal>
    </section>
  );
}

export function ReelEmbed({ code, title }: { code: string; title: string }) {
  return (
    <div className="relative w-full aspect-[9/16] max-h-[560px] bg-navy-950 rounded-2xl overflow-hidden">
      <iframe
        src={`https://www.instagram.com/reel/${code}/embed`}
        title={`Instagram reel: ${title}`}
        loading="lazy"
        allowFullScreen
        className="absolute inset-0 w-full h-full border-0"
      />
    </div>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-line">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between gap-4 h-[72px]">
          <Link to="/" className="flex items-center gap-3 shrink-0" aria-label="360 Brain & Spine — home">
            <img src={brand.logoMark} alt={brand.logoAlt} width={40} height={50} className="h-12 w-auto shrink-0" />
            <span className="min-w-0">
              <span className="block font-serif font-semibold text-navy-900 text-lg leading-tight truncate">
                360 Brain &amp; Spine
              </span>
              <span className="block text-[11px] font-semibold tracking-[0.12em] uppercase text-teal-brand truncate">
                Two Experts. One Team.
              </span>
            </span>
          </Link>
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-4 xl:gap-5 text-sm xl:text-[15px] font-medium whitespace-nowrap">
            {navLinks.slice(1).map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `py-2 underline-offset-8 ${isActive ? 'text-teal-dark underline decoration-2' : 'text-ink hover:text-teal-dark'}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href={doctor.phoneHref}
              className="hidden 2xl:inline-flex items-center gap-2 whitespace-nowrap border border-line hover:border-teal-brand text-navy-900 font-semibold px-4 py-2.5 rounded-full min-h-[48px] text-[15px]"
            >
              <Phone className="w-4 h-4 text-teal-brand" aria-hidden /> {doctor.phoneDisplay}
            </a>
            <Link
              to="/book-appointment"
              className="hidden sm:inline-flex items-center whitespace-nowrap bg-teal-brand hover:bg-teal-dark text-white font-semibold px-5 py-2.5 rounded-full min-h-[48px] text-[15px] transition-colors"
            >
              Book Appointment
            </Link>
            <button
              type="button"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
              className="lg:hidden inline-flex items-center justify-center w-12 h-12 rounded-full border border-line text-navy-900"
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile" className="lg:hidden border-t border-line bg-white px-5 py-4">
          <ul className="space-y-1 text-[17px] font-medium">
            {navLinks.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    `block py-3 px-2 rounded-lg ${isActive ? 'text-teal-dark bg-teal-light' : 'text-ink'}`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
            <li>
              <Link to="/book-appointment" className="block py-3 px-2 rounded-lg text-teal-dark font-semibold">
                Book Appointment
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

export function LinkedInCard({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={`rounded-3xl p-6 sm:p-7 border ${
        dark ? 'bg-navy-800 border-white/10 text-white' : 'bg-navy-900 border-navy-900 text-white'
      }`}
    >
      <div className="flex items-start gap-4">
        <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#0a66c2] shrink-0">
          <Linkedin className="w-6 h-6 text-white" aria-hidden />
        </span>
        <div>
          <h3 className="text-xl font-semibold text-white">Dr. Nitin Naikwade on LinkedIn</h3>
          <p className="mt-1.5 text-navy-100 text-[15px] leading-relaxed">
            Case insights, neurovascular updates and articles on stroke, brain aneurysm and hybrid
            neurosurgery — written for patients, families and fellow clinicians.
          </p>
        </div>
      </div>
      <div className="mt-5 flex flex-col sm:flex-row gap-3">
        <a
          href={doctor.linkedin}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-white text-navy-900 font-semibold px-5 py-3 rounded-full min-h-[52px] hover:bg-navy-50 transition-colors"
        >
          <Linkedin className="w-5 h-5" aria-hidden /> Connect on LinkedIn
        </a>
        <a
          href={doctor.linkedinArticles}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-2 border border-white/30 text-white font-semibold px-5 py-3 rounded-full min-h-[52px] hover:border-teal-300 hover:text-teal-300 transition-colors"
        >
          Read my articles <ArrowUpRight className="w-5 h-5" aria-hidden />
        </a>
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy-950 text-navy-100 pb-24 lg:pb-0">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="inline-block bg-white rounded-2xl px-4 py-3">
            <img src={brand.logo} alt={brand.logoAlt} width={800} height={636} loading="lazy" className="w-44 h-auto" />
          </div>
          <p className="mt-4 font-serif text-xl font-semibold text-white">360 Brain &amp; Spine</p>
          <p className="mt-1 text-sm font-semibold tracking-[0.1em] uppercase text-teal-300">
            Two Experts. One Team.
          </p>
          <p className="mt-1 text-sm text-navy-100">{brand.descriptor}, Mumbai.</p>
          <p className="mt-4 text-[15px] leading-relaxed">
            <Link to={doctors[0].path} className="inline-block py-2 -my-2 font-semibold text-white hover:text-teal-300">{doctors[0].name}</Link>
            {' — '}{doctors[0].title}. {doctor.qualifications}. {doctor.fellowship}. {doctor.registration}.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed">
            <Link to={doctors[1].path} className="inline-block py-2 -my-2 font-semibold text-white hover:text-teal-300">{doctors[1].name}</Link>
            {' — '}{doctors[1].title}. {doctors[1].qualifications}.
          </p>
          <p className="mt-3 text-[15px] leading-relaxed">
            Advanced brain, spine and neuroendovascular care in Mumbai, with video consultations across India.
          </p>
          <div className="mt-5 flex gap-3">
            {[
              { href: doctor.instagram, label: 'Instagram', Icon: Instagram },
              { href: doctor.linkedin, label: 'LinkedIn', Icon: Linkedin },
              { href: doctor.facebook, label: 'Facebook', Icon: Facebook },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/20 hover:border-teal-300 hover:text-teal-300 transition-colors"
              >
                <Icon className="w-5 h-5" aria-hidden />
              </a>
            ))}
          </div>
        </div>
        <nav aria-label="Conditions">
          <p className="font-semibold text-white mb-4">Conditions & Treatments</p>
          <ul className="text-[15px]">
            {conditions.map((c) => (
              <li key={c.slug}>
                <Link to={c.path} className="flex items-center min-h-[44px] py-2 hover:text-teal-300">{c.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Quick links">
          <p className="font-semibold text-white mb-4">Quick Links</p>
          <ul className="text-[15px]">
            <li><Link to="/doctors" className="flex items-center min-h-[44px] py-2 hover:text-teal-300">Our Doctors</Link></li>
            <li><Link to="/doctors/dr-nitin-naikwade" className="flex items-center min-h-[44px] py-2 hover:text-teal-300">Dr. Nitin Naikwade</Link></li>
            <li><Link to="/doctors/dr-ashvini-mahamuni" className="flex items-center min-h-[44px] py-2 hover:text-teal-300">Dr. Ashvini Mahamuni (Naikwade)</Link></li>
            <li><Link to="/book-appointment" className="flex items-center min-h-[44px] py-2 hover:text-teal-300">Book an Appointment</Link></li>
            <li><Link to="/video-consultation" className="flex items-center min-h-[44px] py-2 hover:text-teal-300">Online Video Consultation</Link></li>
            <li><Link to="/videos" className="flex items-center min-h-[44px] py-2 hover:text-teal-300">Latest Videos & Reels</Link></li>
            <li><Link to="/patient-education" className="flex items-center min-h-[44px] py-2 hover:text-teal-300">Patient Education</Link></li>
            <li><Link to="/contact" className="flex items-center min-h-[44px] py-2 hover:text-teal-300">Contact</Link></li>
          </ul>
        </nav>
        <div>
          <p className="font-semibold text-white mb-4">Contact</p>
          <ul className="space-y-3 text-[15px]">
            <li>
              <a href={doctor.phoneHref} className="inline-flex items-center min-h-[44px] py-2 hover:text-teal-300 font-semibold text-white">{doctor.phoneDisplay}</a>
              <span className="block text-sm">Call or WhatsApp</span>
            </li>
            <li>
              <a href={`mailto:${doctor.email}`} className="inline-flex items-center min-h-[44px] py-2 hover:text-teal-300 break-all">{doctor.email}</a>
            </li>
            <li>
              <address className="not-italic">
                {clinic.addressLines.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </address>
              <a href={clinic.mapsLink} target="_blank" rel="noreferrer" className="inline-flex items-center min-h-[44px] py-2 font-semibold text-teal-300 hover:underline underline-offset-4">
                Get directions
              </a>
            </li>
            <li>OPD — Dr. Ashvini Mahamuni: {doctors[1].opd}</li>
            <li>OPD — Dr. Nitin Naikwade: {doctors[0].opd}</li>
            <li>{clinic.sundayNote}</li>
            <li>Video consultation: daily 7–10 PM IST, by prior appointment</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6 text-sm space-y-2">
          <p>{DISCLAIMER}</p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-6">
            <Link to="/privacy-policy" className="inline-flex items-center min-h-[44px] py-2 hover:text-teal-300">Privacy Policy</Link>
            <Link to="/terms-and-conditions" className="inline-flex items-center min-h-[44px] py-2 hover:text-teal-300">Terms &amp; Conditions</Link>
            <Link to="/refund-cancellation-policy" className="inline-flex items-center min-h-[44px] py-2 hover:text-teal-300">Refund &amp; Cancellation Policy</Link>
          </nav>
          <p>© {new Date().getFullYear()} 360 Brain &amp; Spine — Dr. Nitin Naikwade &amp; Dr. Ashvini Mahamuni (Naikwade). All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export function MobileBottomBar() {
  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-line grid grid-cols-3 text-center text-sm font-semibold">
      <a href={doctor.phoneHref} className="flex flex-col items-center gap-0.5 py-2.5 min-h-[56px] justify-center text-navy-900">
        <Phone className="w-5 h-5 text-teal-brand" aria-hidden /> Call
      </a>
      <a
        href={`${doctor.whatsapp}?text=${encodeURIComponent('Hello 360 Brain & Spine, I would like to enquire about a consultation.')}`}
        target="_blank"
        rel="noreferrer"
        className="flex flex-col items-center gap-0.5 py-2.5 min-h-[56px] justify-center text-navy-900 border-x border-line"
      >
        <MessageCircle className="w-5 h-5 text-teal-brand" aria-hidden /> WhatsApp
      </a>
      <Link to="/book-appointment" className="flex flex-col items-center gap-0.5 py-2.5 min-h-[56px] justify-center bg-teal-brand text-white">
        <CalendarCheck className="w-5 h-5" aria-hidden /> Book
      </Link>
    </div>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      href={`${doctor.whatsapp}?text=${encodeURIComponent('Hello 360 Brain & Spine, I would like to enquire about a consultation.')}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="hidden lg:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2 bg-[#1faa55] hover:bg-[#178a45] text-white font-semibold pl-4 pr-5 py-3.5 rounded-full shadow-lg min-h-[56px] transition-colors"
    >
      <MessageCircle className="w-6 h-6" aria-hidden /> WhatsApp
    </a>
  );
}
