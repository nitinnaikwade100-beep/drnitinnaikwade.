import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { articles } from '../data/articles';
import { Breadcrumbs, CtaBand, SectionHeading } from '../components/layout';

export default function PatientEducation() {
  return (
    <>
      <section className="py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Patient Education', path: '/patient-education' }]} />
          <SectionHeading
            eyebrow="360 Brain & Spine · Patient Education"
            title="Understand Your Brain & Spine Health"
            intro="Original articles by Dr. Nitin Naikwade explaining stroke, brain aneurysm, AVM, hybrid neurosurgery and spine care in simple, honest language."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((a) => (
              <article key={a.slug} className="bg-white border border-line rounded-3xl overflow-hidden hover:border-teal-brand hover:shadow-lg transition-all flex flex-col">
                <img src={a.image} alt={a.imageAlt} width={800} height={500} loading="lazy" className="w-full aspect-[16/10] object-cover" />
                <div className="p-6 flex flex-col grow">
                  <h2 className="text-xl font-semibold leading-snug">
                    <Link to={`/patient-education/${a.slug}`} className="hover:text-teal-dark">{a.title}</Link>
                  </h2>
                  <p className="mt-3 text-muted text-[15px] grow">{a.description}</p>
                  <p className="mt-4 text-sm text-muted">{a.readingTime}</p>
                  <Link
                    to={`/patient-education/${a.slug}`}
                    className="mt-2 inline-flex items-center gap-1.5 font-semibold text-teal-dark"
                  >
                    Read article <ArrowRight className="w-4 h-4" aria-hidden />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
