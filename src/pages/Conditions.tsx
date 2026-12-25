import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { conditions, treatments, conditionsHubImage } from '../data/site';
import { Reveal } from '../components/effects';
import { CentreCards } from '../components/centres';
import { Breadcrumbs, CtaBand, EmergencyBanner, SectionHeading } from '../components/layout';

export default function Conditions() {
  return (
    <>
      <section className="py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Conditions', path: '/conditions' }]} />
          <SectionHeading
            eyebrow="360 Brain & Spine · Specialty Centres"
            title="Choose Your Area of Care"
            intro="Six specialty centres in Mumbai, led by Dr. Nitin Naikwade and Dr. Ashvini Mahamuni (Naikwade) — stroke & neurovascular, brain tumour, spine, epilepsy, paediatric and cerebrovascular care, with video consultation and second opinions across India."
          />
          <div className="mb-10 overflow-hidden rounded-3xl bg-navy-950">
            <img
              src={conditionsHubImage.src}
              alt={conditionsHubImage.alt}
              width={1280}
              height={720}
              fetchPriority="high"
              className="aspect-[16/9] sm:aspect-[21/9] w-full object-cover"
            />
          </div>
          <div className="mb-10">
            <EmergencyBanner />
          </div>
          <CentreCards />
          <h2 className="text-3xl sm:text-4xl font-semibold mt-16 mb-8">All Conditions Treated</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {conditions.map((c, i) => (
              <Reveal key={c.slug} delay={(i % 3) * 90} className="h-full">
                <Link
                  to={c.path}
                  className="card-lift group flex h-full flex-col overflow-hidden bg-white border border-line rounded-2xl hover:border-teal-brand"
                >
                  <span className="block overflow-hidden aspect-[16/9] bg-navy-950">
                    <img src={c.image} alt={c.imageAlt} width={1280} height={720} loading="lazy" className="card-img h-full w-full object-cover" />
                  </span>
                  <span className="flex flex-1 flex-col p-6">
                    <h2 className="text-2xl font-semibold group-hover:text-teal-dark">{c.title}</h2>
                    <p className="mt-3 text-muted">{c.short}</p>
                    <span className="mt-auto pt-4 inline-flex items-center gap-1.5 font-semibold text-teal-dark">
                      Symptoms, diagnosis & treatment <ArrowRight className="w-4 h-4" aria-hidden />
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="py-14 sm:py-20 bg-navy-900">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeading dark eyebrow="Advanced Treatments" title="Treatments Offered" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {treatments.map((t, i) => (
              <Reveal key={t.title} delay={(i % 3) * 90} className="h-full">
              <Link
                to={t.path}
                className="card-lift group block h-full bg-navy-800 border border-white/10 rounded-2xl p-6 hover:border-teal-300"
              >
                <h3 className="text-xl font-semibold text-white">{t.title}</h3>
                <p className="mt-3 text-navy-100">{t.desc}</p>
              </Link>
              </Reveal>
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
