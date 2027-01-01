import { useState } from 'react';
import { Search, FileText } from 'lucide-react';
import { Breadcrumbs, CtaBand, SectionHeading } from '../components/layout';

// Guide Kit guides — to add a future PDF, add ONE entry to this list:
// { title, subtitle (Marathi), keywords, pdf: '/file-in-public.pdf', image: '/image-in-public.png' }
// Upload the PDF (and image) to the public/ folder first, then add the entry below.
const guides = [
  {
    title: 'Pituitary Guide Kit',
    subtitle: 'पिट्युटरी ट्युमर — प्रकार, लक्षणे, तपासणी, उपचार (सोप्या मराठीत)',
    keywords: 'pituitary पिट्युटरी tumour tumor prolactinoma GH growth hormone Cushing',
    pdf: '/pituitary-guide-kit.pdf',
    image: '/pituitary-infographic.png',
  },
  {
    title: 'Migraine Guide',
    subtitle: 'मायग्रेनची लक्षणं, ट्रिगर्स, अटॅकच्या वेळी काय करावं आणि नवीन उपचारांची माहिती.',
    keywords: 'migraine मायग्रेन headache डोकेदुखी PACAP CGRP',
    pdf: '/migraine-guide.pdf',
    image: '/migraine-guide-cover.png',
  },
  {
    title: 'Spine Guide',
    subtitle: 'पाठदुखी आणि मणका — कारणं, धोक्याची लक्षणं, काय करावं आणि उपचार कधी लागतो (सोप्या मराठीत).',
    keywords: 'spine मणका पाठदुखी back pain sciatica disc',
    pdf: '/spine-guide.pdf',
    image: '/spine-guide-cover.png',
  },
];

export default function GuideKit() {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const shown = guides.filter(
    (g) => !q || `${g.title} ${g.subtitle} ${g.keywords}`.toLowerCase().includes(q)
  );
  return (
    <>
      <section className="py-10">
        <div className="container mx-auto max-w-6xl px-4">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Guide Kit' }]} />
          <SectionHeading
            eyebrow="Free PDF Guides"
            title="Guide Kit — Patient Guides"
            sub="डॉ. नितीन नाईकवाडे यांचे मोफत मार्गदर्शक PDF. शोधा, वाचा, डाउनलोड करा आणि शेअर करा."
          />
          <div className="mx-auto mb-10 flex max-w-xl items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 shadow-sm">
            <Search size={20} className="text-slate-400" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search guides… e.g. pituitary, migraine, मायग्रेन"
              aria-label="Search guides"
              className="w-full bg-transparent outline-none"
            />
          </div>
          {shown.length === 0 ? (
            <p className="text-center text-slate-500">No guides match “{query}”. Try another word.</p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {shown.map((g) => (
                <article key={g.title} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                  <img src={g.image} alt={`${g.title} cover`} className="h-44 w-full object-cover" loading="lazy" />
                  <div className="p-5">
                    <h3 className="mb-1 text-lg font-semibold text-slate-900">{g.title}</h3>
                    <p className="mb-4 text-sm text-slate-600">{g.subtitle}</p>
                    <a className="btn btn-primary inline-flex items-center gap-2" href={g.pdf} target="_blank" rel="noreferrer">
                      <FileText size={18} aria-hidden="true" /> Open PDF
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
