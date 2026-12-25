import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { conditions, treatments } from '../data/site';
import { Breadcrumbs, CtaBand, EmergencyBanner, SectionHeading } from '../components/layout';

export default function Conditions() {
  return (
    <>
      <section className="py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Conditions', path: '/conditions' }]} />
          <SectionHeading
            eyebrow="Brain & Spine Conditions"
            title="Conditions Treated by Dr. Nitin Naikwade"
            intro="Neurosurgical and neuroendovascular care in Mumbai for stroke, brain aneurysm, brain haemorrhage, cerebrovascular disorders and complex spine conditions — with video consultation and second opinions across India."
          />
          <div className="mb-10">
            <EmergencyBanner />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {conditions.map((c) => (
              <Link
                key={c.slug}
                to={c.path}
                className="group bg-white border border-line rounded-2xl p-6 hover:border-teal-brand hover:shadow-lg transition-all"
              >
                <h2 className="text-2xl font-semibold group-hover:text-teal-dark">{c.title}</h2>
                <p className="mt-3 text-muted">{c.short}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 font-semibold text-teal-dark">
                  Symptoms, diagnosis & treatment <ArrowRight className="w-4 h-4" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="py-14 sm:py-20 bg-navy-900">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeading dark eyebrow="Advanced Treatments" title="Treatments Offered" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {treatments.map((t) => (
              <Link
                key={t.title}
                to={t.path}
                className="group bg-navy-800 border border-white/10 rounded-2xl p-6 hover:border-teal-300 transition-colors"
              >
                <h3 className="text-xl font-semibold text-white">{t.title}</h3>
                <p className="mt-3 text-navy-100">{t.desc}</p>
              </Link>
            ))}
          </div>
          <p className="mt-8 text-navy-100">
            Also treated: brain tumours, arteriovenous malformations (AVM), dural arteriovenous fistulas, carotid and
            intracranial artery stenosis, hydrocephalus, and spinal tumours. If your condition is not listed,{' '}
            <Link to="/contact" className="text-teal-300 underline underline-offset-4">contact us</Link> or book a video
            consultation for guidance.
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
