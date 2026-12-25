import { Link, useLocation } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { articles } from '../data/articles';
import { DISCLAIMER, SITE_URL, doctor } from '../data/site';
import { Breadcrumbs, CtaBand, EmergencyBanner, JsonLd } from '../components/layout';
import NotFound from './NotFound';

export default function ArticlePage() {
  const slug = useLocation().pathname.split('/').filter(Boolean).pop();
  const article = articles.find((a) => a.slug === slug);
  if (!article) return <NotFound />;

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          description: article.description,
          image: `${SITE_URL}${article.image}`,
          url: `${SITE_URL}/patient-education/${article.slug}`,
          author: { '@id': `${SITE_URL}/#physician` },
          publisher: { '@id': `${SITE_URL}/#physician` },
          inLanguage: 'en-IN',
        }}
      />
      <section className="py-10 sm:py-16">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', path: '/' },
              { label: 'Patient Education', path: '/patient-education' },
              { label: article.title, path: `/patient-education/${article.slug}` },
            ]}
          />
          <h1 className="text-4xl sm:text-[2.75rem] font-semibold leading-tight">{article.title}</h1>
          <p className="mt-4 text-muted">
            By {doctor.name}, {doctor.qualifications} · {article.readingTime}
          </p>
          <img
            src={article.image}
            alt={article.imageAlt}
            width={1200}
            height={675}
            className="mt-8 w-full aspect-[16/9] object-cover rounded-3xl"
          />
          <div className="prose-medical mt-10 text-lg">
            {article.sections.map((section) => (
              <div key={section.heading}>
                <h2 className="text-3xl font-semibold mt-10 mb-4">{section.heading}</h2>
                {section.paragraphs.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
                {section.bullets && (
                  <ul>
                    {section.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
          <div className="my-10">
            <EmergencyBanner compact />
          </div>
          <h2 className="text-2xl font-semibold mb-4">Related Pages</h2>
          <ul className="space-y-2">
            {article.related.map((r) => (
              <li key={r.path}>
                <Link to={r.path} className="inline-flex items-center gap-2 font-medium text-teal-dark hover:underline underline-offset-4 py-2.5 min-h-[44px]">
                  <ArrowRight className="w-4 h-4" aria-hidden /> {r.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-12 text-sm text-muted border-t border-line pt-5">{DISCLAIMER}</p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
