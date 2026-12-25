import { Link, useLocation } from 'react-router';
import { ArrowRight, CalendarCheck, Video } from 'lucide-react';
import { conditionPages } from '../data/conditions';
import { conditions, conditionDoctors, doctorById, DISCLAIMER, SITE_URL } from '../data/site';
import { Breadcrumbs, CtaBand, EmergencyBanner, FaqList, JsonLd, faqSchema } from '../components/layout';
import { Reveal } from '../components/effects';
import NotFound from './NotFound';

export default function ConditionPage() {
  const slug = useLocation().pathname.split('/').filter(Boolean).pop();
  const page = slug ? conditionPages[slug] : undefined;
  if (!page) return <NotFound />;
  const summary = conditions.find((c) => c.slug === page.slug);
  const pageDoctors = (conditionDoctors[page.slug] ?? ['nitin']).map(doctorById);
  const doctorNames = pageDoctors.map((d) => d.name).join(' & ');
  const bookPath =
    pageDoctors.length === 1 ? `/book-appointment?doctor=${pageDoctors[0].id}` : '/book-appointment';

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'MedicalWebPage',
          name: page.h1,
          url: `${SITE_URL}/${page.slug}`,
          description: summary?.short,
          about: { '@type': 'MedicalCondition', name: summary?.title },
          author: pageDoctors.map((d) => ({ '@id': d.schemaId })),
          reviewedBy: pageDoctors.map((d) => ({ '@id': d.schemaId })),
          inLanguage: 'en-IN',
          primaryImageOfPage: summary ? `${SITE_URL}${summary.image}` : undefined,
        }}
      />
      <JsonLd data={faqSchema(page.faqs)} />
      <section className="py-10 sm:py-16">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', path: '/' },
              { label: 'Conditions', path: '/conditions' },
              { label: summary?.title ?? page.h1, path: `/${page.slug}` },
            ]}
          />
          <h1 className="text-4xl sm:text-5xl font-semibold leading-tight">{page.h1}</h1>
          {summary && (
            <figure className="mt-8 overflow-hidden rounded-3xl bg-navy-950">
              <img
                src={summary.image}
                alt={summary.imageAlt}
                width={1280}
                height={720}
                fetchPriority="high"
                className="fx-img aspect-[16/9] w-full object-cover"
              />
            </figure>
          )}
          <div className="prose-medical mt-6 text-lg">
            {page.intro.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>

          <div className="my-8">
            <EmergencyBanner compact />
          </div>

          <h2 className="text-3xl font-semibold mt-12 mb-4">Symptoms & Warning Signs</h2>
          <ul className="list-disc pl-6 space-y-2 text-ink">
            {page.symptoms.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>

          <h2 className="text-3xl font-semibold mt-12 mb-4">How It Is Diagnosed</h2>
          <ul className="list-disc pl-6 space-y-2 text-ink">
            {page.diagnosis.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>

          <h2 className="text-3xl font-semibold mt-12 mb-5">Treatment Options</h2>
          <div className="space-y-4">
            {page.treatments.map((t, i) => (
              <Reveal key={t.title} delay={Math.min(i, 3) * 70}>
              <div className="card-lift border border-line rounded-2xl p-6 bg-white">
                <h3 className="text-xl font-semibold">{t.title}</h3>
                <p className="mt-2 text-muted">{t.desc}</p>
              </div>
              </Reveal>
            ))}
          </div>

          <h2 className="text-3xl font-semibold mt-12 mb-4">When to Consult a Neurosurgeon</h2>
          <ul className="list-disc pl-6 space-y-2 text-ink">
            {page.whenToConsult.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>

          <div className="mt-10 bg-teal-light border border-teal-brand/20 rounded-2xl p-6">
            <h2 className="text-xl font-semibold mb-2">मराठीत माहिती</h2>
            <p className="text-ink">{page.marathi}</p>
          </div>

          <div className="mt-10 bg-navy-900 rounded-3xl p-7 sm:p-9 text-white">
            <h2 className="text-2xl sm:text-3xl font-semibold text-white">Discuss Your Reports With {doctorNames}</h2>
            <p className="mt-3 text-navy-100">
              In-person consultation in Mumbai, or video consultation from anywhere in India — by prior appointment.
              Share your scans on WhatsApp before the call.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Link
                to={bookPath}
                className="inline-flex items-center justify-center gap-2 bg-teal-brand hover:bg-teal-dark text-white font-semibold px-6 py-3.5 rounded-full min-h-[56px] transition-colors"
              >
                <CalendarCheck className="w-5 h-5" aria-hidden /> Book Appointment
              </Link>
              <Link
                to="/video-consultation"
                className="inline-flex items-center justify-center gap-2 bg-white text-navy-900 font-semibold px-6 py-3.5 rounded-full min-h-[56px] hover:bg-navy-50 transition-colors"
              >
                <Video className="w-5 h-5" aria-hidden /> Video Consultation
              </Link>
            </div>
          </div>

          <h2 className="text-3xl font-semibold mt-14 mb-5">Frequently Asked Questions</h2>
          <FaqList faqs={page.faqs} />

          <h2 className="text-2xl font-semibold mt-14 mb-4">Related Pages</h2>
          <ul className="space-y-2">
            {page.related.map((r) => (
              <li key={r.path}>
                <Link to={r.path} className="inline-flex items-center gap-2 font-medium text-teal-dark hover:underline underline-offset-4 py-2.5 min-h-[44px]">
                  <ArrowRight className="w-4 h-4" aria-hidden /> {r.label}
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-12 text-sm text-muted border-t border-line pt-5">{DISCLAIMER}</p>
          <p className="mt-2 text-sm text-muted">
            Content reviewed by{' '}
            {pageDoctors.map((d, i) => (
              <span key={d.id}>
                {i > 0 && ' and '}
                <Link to={d.path} className="font-medium text-teal-dark hover:underline underline-offset-4">
                  {d.name}
                </Link>
                , {d.qualifications}
              </span>
            ))}
            .
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
