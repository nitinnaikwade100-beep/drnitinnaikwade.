import { Link } from 'react-router';
import { ArrowRight, CalendarCheck, GraduationCap, Instagram, MonitorSmartphone, Phone, Video } from 'lucide-react';
import { doctor, treatments, reels, expertiseAreas } from '../data/site';
import { articles } from '../data/articles';
import { SectionHeading, EmergencyBanner, CtaBand, ReelEmbed, FaqList, faqSchema, JsonLd, LinkedInCard } from '../components/layout';
import { Reveal, VesselCanvas, HeroParallax, Marquee, PulseLine, SpinBadge, CountUp } from '../components/effects';
import { DoctorCards } from '../components/doctors';
import { CentreCards, SpecialtyNavigator } from '../components/centres';

const homeFaqs = [
  {
    q: 'How do I book a video consultation?',
    a: 'Choose a date and a 30-minute slot between 7:00 and 9:30 PM (daily, by prior appointment) on the booking page. Your booking opens on WhatsApp with the details filled in, and is confirmed there. Share your scans and reports on WhatsApp before the call.',
  },
  {
    q: 'Do you offer second opinions on scans?',
    a: 'Yes. Second opinions for brain aneurysm, stroke, brain tumour, AVM and spine conditions are available by video consultation across India. Keep your MRI/CT images and reports ready and share them before the appointment.',
  },
  {
    q: 'Where can I see Dr. Naikwade in person?',
    a: 'In-person consultations at 360 Brain & Spine are in Mumbai, by prior appointment. Call or WhatsApp +91 98230 12307 to schedule. For emergencies such as stroke symptoms, call 112 or go to the nearest hospital immediately.',
  },
  {
    q: 'What does "hybrid neurosurgeon" mean?',
    a: 'A hybrid neurosurgeon is dual-trained in open microsurgical brain/spine surgery and in neuroendovascular intervention (treating brain blood vessels from inside with catheters). This allows unbiased treatment choices — for example, coiling vs clipping for an aneurysm — based on your anatomy.',
  },
];

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema(homeFaqs)} />

      {/* HERO */}
      <HeroParallax className="relative overflow-hidden bg-navy-950 text-white">
        <VesselCanvas className="absolute inset-0 w-full h-full opacity-70" />
        <div aria-hidden className="hero-glow absolute -top-32 right-0 w-[34rem] h-[34rem] rounded-full bg-teal-500/15 blur-3xl pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-12 pb-14 lg:pt-20 lg:pb-24 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="hero-in text-sm font-semibold tracking-[0.14em] uppercase text-teal-300 mb-4">
              360 Brain &amp; Spine · Mumbai · Video Consultation Across India
            </p>
            <h1 className="hero-in text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.12] font-semibold text-white" style={{ animationDelay: '120ms' }}>
              Advanced Brain, Spine &amp; Neuroendovascular Care
            </h1>
            <p className="hero-in mt-5 text-lg sm:text-xl text-navy-100 leading-relaxed" style={{ animationDelay: '240ms' }}>
              A comprehensive neurosurgical &amp; neurovascular centre for stroke, brain tumour, spine, epilepsy and
              paediatric neurosurgery. <span className="font-semibold text-white">Two Experts. One Team.</span>
            </p>
            <div className="hero-in mt-6 grid sm:grid-cols-2 gap-4" style={{ animationDelay: '360ms' }}>
              <p>
                <Link to="/doctors/dr-nitin-naikwade" className="font-serif font-semibold text-white text-xl hover:text-teal-300">
                  Dr. Nitin Naikwade
                </Link>
                <span className="block text-teal-300 font-medium mt-1">Hybrid Neurosurgeon | Neuroendovascular Specialist</span>
                <span className="block text-navy-100 mt-1">Endovascular · Stroke &amp; aneurysm · Brain tumour · Spine</span>
              </p>
              <p>
                <Link to="/doctors/dr-ashvini-mahamuni" className="font-serif font-semibold text-white text-xl hover:text-teal-300">
                  Dr. Ashvini Mahamuni (Naikwade)
                </Link>
                <span className="block text-teal-300 font-medium mt-1">Neurosurgeon</span>
                <span className="block text-navy-100 mt-1">Epilepsy · Paediatric neurosurgery · Cerebrovascular · Microvascular</span>
              </p>
            </div>
            <div className="hero-in mt-8 flex flex-col sm:flex-row gap-3" style={{ animationDelay: '480ms' }}>
              <Link
                to="/book-appointment"
                className="inline-flex items-center justify-center gap-2 bg-teal-brand hover:bg-teal-dark text-white font-semibold px-7 py-4 rounded-full min-h-[60px] text-lg whitespace-nowrap transition-colors"
              >
                <CalendarCheck className="w-5 h-5" aria-hidden /> Book OPD Appointment
              </Link>
              <Link
                to="/video-consultation"
                className="inline-flex items-center justify-center gap-2 bg-white text-navy-900 hover:bg-navy-50 font-semibold px-7 py-4 rounded-full min-h-[60px] text-lg whitespace-nowrap transition-colors"
              >
                <Video className="w-5 h-5" aria-hidden /> Book Video Consultation
              </Link>
            </div>
            <a href={doctor.phoneHref} className="mt-5 inline-flex items-center gap-2 text-navy-100 hover:text-white font-medium py-2">
              <Phone className="w-5 h-5 text-teal-300" aria-hidden /> {doctor.phoneDisplay}
            </a>
            <PulseLine className="mt-4 h-7 w-64 text-teal-300/80" />
            <dl className="hero-in mt-4 grid grid-cols-3 max-w-md divide-x divide-white/10 border-y border-white/10 py-4" style={{ animationDelay: '600ms' }}>
              <div className="pr-4">
                <dt className="sr-only">Specialty centres</dt>
                <dd className="font-serif text-3xl font-bold text-white"><CountUp end={6} /></dd>
                <dd className="text-xs uppercase tracking-wider text-navy-100 mt-1">Specialty Centres</dd>
              </div>
              <div className="px-4">
                <dt className="sr-only">Neurosurgeons</dt>
                <dd className="font-serif text-3xl font-bold text-white"><CountUp end={2} /></dd>
                <dd className="text-xs uppercase tracking-wider text-navy-100 mt-1">Neurosurgeons, One Team</dd>
              </div>
              <div className="pl-4">
                <dt className="sr-only">Video consultation hours</dt>
                <dd className="font-serif text-3xl font-bold text-white">7–10<span className="text-lg"> PM</span></dd>
                <dd className="text-xs uppercase tracking-wider text-navy-100 mt-1">Daily Video Consults</dd>
              </div>
            </dl>
          </div>
          <div className="parallax-2 relative grid grid-cols-2 gap-4 max-w-lg mx-auto lg:max-w-none w-full">
            <img
              src={doctor.photo}
              alt={doctor.photoAlt}
              width={900}
              height={1100}
              fetchPriority="high"
              className="w-full aspect-[3/4] object-cover object-top rounded-3xl"
            />
            <img
              src="/images/dr-ashvini.jpg"
              alt="Dr. Ashvini Mahamuni (Naikwade), neurosurgeon specialising in epilepsy, cerebrovascular and pediatric neurosurgery in Mumbai"
              width={900}
              height={1100}
              fetchPriority="high"
              className="w-full aspect-[3/4] object-cover object-top rounded-3xl mt-8"
            />
            <div className="parallax-3 absolute -left-3 sm:-left-8 top-6 z-10">
              <span className="floaty inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 text-sm font-semibold shadow-lg">
                <span className="w-2 h-2 rounded-full bg-teal-300 animate-pulse" aria-hidden /> Stroke &amp; Thrombectomy
              </span>
            </div>
            <div className="parallax-3 absolute -right-2 sm:-right-5 bottom-16 z-10">
              <span className="floaty-slow inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 text-sm font-semibold shadow-lg" style={{ animationDelay: '1.2s' }}>
                <span className="w-2 h-2 rounded-full bg-cyan-300 animate-pulse" aria-hidden /> Epilepsy Surgery
              </span>
            </div>
            <div className="parallax-3 absolute left-1/2 -translate-x-1/2 -bottom-8 z-10 hidden sm:block">
              <SpinBadge className="w-28 h-28 rounded-full bg-navy-900/70 backdrop-blur-md border border-white/15 shadow-2xl" />
            </div>
          </div>
        </div>
        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pb-10">
          <EmergencyBanner />
        </div>
      </HeroParallax>

      {/* SPECIALTY TICKER */}
      <div className="bg-navy-900 border-y border-white/10 text-navy-100 py-4 text-[15px] font-semibold tracking-wide">
        <Marquee
          label="Specialties at 360 Brain and Spine"
          items={['Stroke & Thrombectomy', 'Brain Aneurysm', 'Brain Tumour', 'Epilepsy Surgery', 'Paediatric Neurosurgery', 'Cerebrovascular', 'Spine Disorders', 'Neuroendovascular', 'Second Opinion', 'Video Consultation Pan-India']}
        />
      </div>

      {/* CREDIBILITY */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-12">
          <div>
            <SectionHeading
              eyebrow="360 Brain & Spine"
              title="Dual-Trained in Surgery and Endovascular Intervention"
              intro="Most brain blood-vessel conditions can be treated two ways — open surgery or from inside the vessel. At 360 Brain & Spine both perspectives sit at the same table, so your treatment plan is chosen for your anatomy, not limited by one technique."
            />
            <div className="flex gap-4 items-start bg-surface border border-line rounded-2xl p-5">
              <GraduationCap className="w-8 h-8 text-teal-brand shrink-0" aria-hidden />
              <div>
                <p className="font-semibold text-navy-900">{doctor.qualifications}</p>
                <p className="text-muted mt-1">{doctor.training}</p>
              </div>
            </div>
            <Link to="/doctors/dr-nitin-naikwade" className="mt-6 inline-flex items-center gap-2 font-semibold text-teal-dark hover:underline underline-offset-4 py-2">
              About Dr. Nitin Naikwade <ArrowRight className="w-5 h-5" aria-hidden />
            </Link>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-5">Areas of Expertise</h3>
            <ul className="grid sm:grid-cols-2 gap-3">
              {expertiseAreas.map((area) => (
                <li key={area} className="border border-line rounded-xl px-4 py-3.5 font-medium text-ink bg-white">
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* OUR DOCTORS */}
      <section className="py-14 sm:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeading
            eyebrow="Our Doctors"
            title="Two Experts. One Team."
            intro="A husband-wife neurosurgical team with complementary expertise: hybrid neuroendovascular care, epilepsy surgery, cerebrovascular, paediatric and microvascular neurosurgery — discussed together before any decision."
          />
          <DoctorCards />
        </div>
      </section>

      {/* SPECIALTY CENTRES */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeading
            eyebrow="Specialty Centres"
            title="Choose Your Area of Care"
            intro="Six specialty centres under one brand — each led by the specialist whose expertise fits your condition, with clear information on symptoms, diagnosis and treatment."
          />
          <CentreCards />
          <div className="mt-10">
            <SpecialtyNavigator />
          </div>
        </div>
      </section>

      {/* TREATMENTS */}
      <section className="py-14 sm:py-20 bg-navy-900">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeading
            dark
            eyebrow="Advanced Treatments"
            title="Surgical and Endovascular Expertise Under One Roof"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {treatments.map((t, i) => (
              <Reveal key={t.title} delay={(i % 3) * 90} className="h-full">
              <Link
                to={t.path}
                className="card-lift group block h-full bg-navy-800 border border-white/10 rounded-2xl p-6 hover:border-teal-300"
              >
                <h3 className="text-xl font-semibold text-white">{t.title}</h3>
                <p className="mt-3 text-navy-100">{t.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 font-semibold text-teal-300">
                  Learn more <ArrowRight className="w-4 h-4" aria-hidden />
                </span>
              </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* VIDEO CONSULTATION */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeading
              eyebrow="Online Video Consultation"
              title="Expert Neurosurgical Consultation. Wherever You Are in India."
              intro="No travel, no waiting room. Discuss your reports, scans and treatment options with our specialists from your home — by prior appointment, daily 7–10 PM."
            />
            <ol className="space-y-5">
              {[
                { title: 'Book your slot', desc: 'Pick a date and time (7:00–9:30 PM daily). Booking is confirmed on WhatsApp.' },
                { title: 'Share your reports', desc: 'Send MRI/CT reports and images on WhatsApp before the call so the consultation is specific to your case.' },
                { title: 'Video consultation & plan', desc: 'A clear explanation of your condition, treatment options, and next steps — including whether you need to travel to Mumbai at all.' },
              ].map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-teal-light text-teal-dark font-bold shrink-0">
                    {i + 1}
                  </span>
                  <span>
                    <span className="block font-semibold text-navy-900">{step.title}</span>
                    <span className="text-muted">{step.desc}</span>
                  </span>
                </li>
              ))}
            </ol>
            <Link
              to="/video-consultation"
              className="mt-8 inline-flex items-center gap-2 bg-teal-brand hover:bg-teal-dark text-white font-semibold px-7 py-4 rounded-full min-h-[60px] text-lg whitespace-nowrap transition-colors"
            >
              <MonitorSmartphone className="w-5 h-5" aria-hidden /> Book Video Consultation
            </Link>
          </div>
          <Reveal variant="right">
          <img
            src="/images/dr-nitin-whitecoat.jpg"
            alt="Dr. Nitin Naikwade during consultation"
            width={900}
            height={1000}
            loading="lazy"
            className="fx-img w-full aspect-[4/5] max-w-md mx-auto object-cover object-top rounded-3xl"
          />
          </Reveal>
        </div>
      </section>

      {/* REELS */}
      <section className="py-14 sm:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeading
            eyebrow="Patient Education Videos"
            title="Latest From Dr. Nitin Naikwade"
            intro="Short videos explaining stroke, brain aneurysm and spine conditions in simple language."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {reels.map((reel, i) => (
              <Reveal key={reel.code} delay={(i % 3) * 90} className="h-full">
              <article className="card-lift h-full bg-white border border-line rounded-3xl p-4">
                <ReelEmbed code={reel.code} title={reel.title} />
                <h3 className="mt-4 text-lg font-semibold leading-snug">
                  <Link to={`/videos/${reel.slug}`} className="hover:text-teal-dark">{reel.title}</Link>
                </h3>
                <p className="mt-1 text-sm font-semibold tracking-wide uppercase text-teal-brand">{reel.topic}</p>
              </article>
              </Reveal>
            ))}
          </div>
          <div className="hero-in mt-8 flex flex-col sm:flex-row gap-3" style={{ animationDelay: '480ms' }}>
            <Link to="/videos" className="inline-flex items-center justify-center gap-2 border border-navy-900 text-navy-900 font-semibold px-6 py-3.5 rounded-full min-h-[56px] hover:bg-navy-50">
              All videos
            </Link>
            <a
              href={doctor.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-navy-900 text-white font-semibold px-6 py-3.5 rounded-full min-h-[56px] hover:bg-navy-800"
            >
              <Instagram className="w-5 h-5" aria-hidden /> Follow {doctor.instagramHandle}
            </a>
          </div>
        </div>
      </section>

      {/* EDUCATION + FAQ */}
      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-12">
          <div>
            <SectionHeading eyebrow="Patient Education" title="Understand Your Condition" />
            <ul className="space-y-4">
              {articles.slice(0, 4).map((a, i) => (
                <li key={a.slug}>
                  <Reveal variant="left" delay={i * 80}>
                  <Link to={`/patient-education/${a.slug}`} className="card-lift group block border border-line rounded-2xl p-5 hover:border-teal-brand">
                    <span className="font-serif text-lg font-semibold text-navy-900 group-hover:text-teal-dark leading-snug block">{a.title}</span>
                    <span className="text-sm text-muted mt-1 block">{a.readingTime}</span>
                  </Link>
                  </Reveal>
                </li>
              ))}
            </ul>
            <Link to="/patient-education" className="mt-5 inline-flex items-center gap-2 font-semibold text-teal-dark hover:underline underline-offset-4 py-2">
              All articles <ArrowRight className="w-5 h-5" aria-hidden />
            </Link>
            <div className="mt-6">
              <LinkedInCard />
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="Common Questions" title="Frequently Asked Questions" />
            <FaqList faqs={homeFaqs} />
          </div>
        </div>
      </section>

      {/* CONTACT STRIP */}
      <section className="py-14 sm:py-16 bg-teal-light">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid md:grid-cols-3 gap-8">
          <Reveal delay={0}>
          <div>
            <h3 className="text-xl font-semibold">360 Brain &amp; Spine — Mumbai</h3>
            <p className="mt-2 text-muted">In-person consultations in Mumbai, by prior appointment. Hospital/clinic setup details will be announced here.</p>
          </div>
          </Reveal>
          <Reveal delay={100}>
          <div>
            <h3 className="text-xl font-semibold">Video Consultation — Pan-India</h3>
            <p className="mt-2 text-muted">Daily 7–10 PM IST, by prior appointment. Second opinions on scans and reports from anywhere in India.</p>
          </div>
          </Reveal>
          <Reveal delay={200}>
          <div>
            <h3 className="text-xl font-semibold">Contact</h3>
            <p className="mt-2">
              <a href={doctor.phoneHref} className="font-semibold text-navy-900 hover:text-teal-dark">{doctor.phoneDisplay}</a>
              <span className="block text-muted mt-1 break-all">{doctor.email}</span>
            </p>
          </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
