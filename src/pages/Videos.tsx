import { Link } from 'react-router';
import { Instagram } from 'lucide-react';
import { doctor, reels } from '../data/site';
import { Breadcrumbs, CtaBand, ReelEmbed, SectionHeading } from '../components/layout';
import { Reveal } from '../components/effects';

export default function Videos() {
  return (
    <>
      <section className="py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Videos', path: '/videos' }]} />
          <SectionHeading
            eyebrow="360 Brain & Spine · Latest Videos & Instagram Reels"
            title="Brain & Spine, Explained on Video"
            intro={`Short patient-education reels from ${doctor.instagramHandle} — stroke, brain aneurysm and brain tumour awareness in simple language.`}
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {reels.map((reel, i) => (
              <Reveal key={reel.code} delay={(i % 3) * 90} className="h-full">
              <article className="h-full bg-white border border-line rounded-3xl p-4">
                <ReelEmbed code={reel.code} title={reel.title} />
                <h2 className="mt-4 text-lg font-semibold leading-snug">
                  <Link to={`/videos/${reel.slug}`} className="hover:text-teal-dark">{reel.title}</Link>
                </h2>
                <p className="mt-1 text-sm font-semibold tracking-wide uppercase text-teal-brand">{reel.topic}</p>
                <p className="mt-2 text-muted text-[15px]">{reel.description}</p>
              </article>
              </Reveal>
            ))}
          </div>
          <a
            href={doctor.instagram}
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-flex items-center gap-2 bg-navy-900 text-white font-semibold px-6 py-3.5 rounded-full min-h-[56px] hover:bg-navy-800"
          >
            <Instagram className="w-5 h-5" aria-hidden /> Follow {doctor.instagramHandle} on Instagram
          </a>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
