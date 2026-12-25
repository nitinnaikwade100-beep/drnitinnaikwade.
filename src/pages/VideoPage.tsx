import { Link, useLocation } from 'react-router';
import { ArrowRight, Instagram } from 'lucide-react';
import { doctor, reels, SITE_URL, DISCLAIMER } from '../data/site';
import { Breadcrumbs, CtaBand, EmergencyBanner, JsonLd, ReelEmbed } from '../components/layout';
import NotFound from './NotFound';

export default function VideoPage() {
  const slug = useLocation().pathname.split('/').filter(Boolean).pop();
  const reel = reels.find((r) => r.slug === slug);
  if (!reel) return <NotFound />;
  const others = reels.filter((r) => r.slug !== reel.slug);

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'VideoObject',
          name: reel.title,
          description: reel.description,
          thumbnailUrl: `${SITE_URL}/images/dr-nitin-scrubs.jpg`,
          embedUrl: `https://www.instagram.com/reel/${reel.code}/embed`,
          url: `${SITE_URL}/videos/${reel.slug}`,
          author: { '@id': `${SITE_URL}/#physician` },
          inLanguage: 'mr-IN',
        }}
      />
      <section className="py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', path: '/' },
              { label: 'Videos', path: '/videos' },
              { label: reel.title, path: `/videos/${reel.slug}` },
            ]}
          />
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="max-w-md w-full mx-auto lg:mx-0">
              <ReelEmbed code={reel.code} title={reel.title} />
            </div>
            <div>
              <p className="text-sm font-semibold tracking-[0.14em] uppercase text-teal-brand">{reel.topic}</p>
              <h1 className="mt-3 text-4xl sm:text-[2.75rem] font-semibold leading-tight">{reel.title}</h1>
              <p className="mt-5 text-lg text-ink">{reel.description}</p>
              <p className="mt-4 text-muted">
                By {doctor.name}, {doctor.title}, Mumbai. Originally published on Instagram ({doctor.instagramHandle}).
              </p>
              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <a
                  href={`https://www.instagram.com/reel/${reel.code}/`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-navy-900 text-white font-semibold px-6 py-3.5 rounded-full min-h-[56px] hover:bg-navy-800"
                >
                  <Instagram className="w-5 h-5" aria-hidden /> Watch on Instagram
                </a>
                <Link
                  to={reel.relatedPath}
                  className="inline-flex items-center justify-center gap-2 border border-navy-900 text-navy-900 font-semibold px-6 py-3.5 rounded-full min-h-[56px] hover:bg-navy-50"
                >
                  {reel.relatedLabel} <ArrowRight className="w-4 h-4" aria-hidden />
                </Link>
              </div>
              <div className="mt-8">
                <EmergencyBanner compact />
              </div>
              <h2 className="text-2xl font-semibold mt-10 mb-4">More Videos</h2>
              <ul className="space-y-2">
                {others.map((r) => (
                  <li key={r.slug}>
                    <Link to={`/videos/${r.slug}`} className="inline-flex items-center gap-2 font-medium text-teal-dark hover:underline underline-offset-4 py-2.5 min-h-[44px]">
                      <ArrowRight className="w-4 h-4" aria-hidden /> {r.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-10 text-sm text-muted border-t border-line pt-5">{DISCLAIMER}</p>
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
