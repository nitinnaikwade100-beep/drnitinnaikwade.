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
];

export default function GuideKit() {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const shown = guides.filter(
    (g) => !q || `${g.title} ${g.subtitle} ${g.keywords}`.toLowerCase().includes(q)
  );
  return (
    <>
      <section className="py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Guide Kit', path: '/guide-kit' }]} />
          <SectionHeading
            eyebrow="360 Brain & Spine · Guide Kit"
            title="Guide Kit — Free Patient Guides"
            intro="मोफत पेशंट गाइड्स सोप्या मराठीत — Free patient guide kits in simple Marathi. Search, open and share."
          />
          <div className="relative max-w-xl mx-auto mt-8 mb-10">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search guides… / गाइड शोधा (e.g. pituitary)"
              aria-label="Search guides"
              className="w-full pl-12 pr-4 py-3.5 rounded-full border border-line bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
          </div>
          {shown.length === 0 ? (
            <p className="text-center text-muted">No guide found. / गाइड सापडली नाही. Try another word.</p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {shown.map((g) => (
                <article key={g.pdf} className="h-full bg-white border border-line rounded-3xl overflow-hidden flex flex-col">
                  <img src={g.image} alt={g.title} width={800} height={600} loading="lazy" className="w-full aspect-[4/3] object-cover object-top" />
                  <div className="p-6 flex flex-col grow">
                    <h2 className="text-xl font-semibold leading-snug">{g.title}</h2>
                    <p className="mt-3 text-muted text-[15px] grow">{g.subtitle}</p>
                    <a href={g.pdf} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center justify-center gap-2 bg-teal-700 hover:bg-teal-800 text-white font-semibold px-5 py-3 rounded-full min-h-[44px]">
                      <FileText className="w-5 h-5" aria-hidden /> Open PDF / PDF उघडा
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
