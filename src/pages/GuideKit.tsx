import { useState } from 'react';
import { Search, FileText } from 'lucide-react';
import { PageHero } from '../components/ui';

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
];

export default function GuideKit() {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const shown = guides.filter(
    (g) => !q || `${g.title} ${g.subtitle} ${g.keywords}`.toLowerCase().includes(q)
  );
  return (
    <>
      <PageHero
        title="Guide Kit"
        highlight="Free patient guides"
        intro="मोफत पेशंट गाइड्स सोप्या मराठीत — Free patient guide kits in simple Marathi. Search, open and share."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Guide Kit' }]}
      />
      <section className="py-12 sm:py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative max-w-xl mx-auto mb-10">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search guides… / गाइड शोधा (e.g. pituitary)"
              aria-label="Search guides"
              className="w-full pl-12 pr-4 py-3.5 rounded-full border border-slate-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-600 text-slate-800"
            />
          </div>
          {shown.length === 0 ? (
            <p className="text-center text-slate-600">No guide found. / गाइड सापडली नाही. Try another word.</p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {shown.map((g) => (
                <article key={g.pdf} className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden flex flex-col">
                  <img src={g.image} alt={g.title} className="w-full aspect-[4/3] object-cover object-top" loading="lazy" />
                  <div className="p-6 flex flex-col flex-1">
                    <h2 className="text-xl font-bold text-navy">{g.title}</h2>
                    <p className="text-slate-600 mt-2 flex-1">{g.subtitle}</p>
                    <a
                      href={g.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center justify-center gap-2 bg-teal-700 hover:bg-teal-800 text-white font-semibold px-5 py-3 rounded-full"
                    >
                      <FileText className="w-5 h-5" /> Open PDF / PDF उघडा
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
