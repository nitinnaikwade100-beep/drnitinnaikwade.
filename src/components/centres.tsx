import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, CalendarCheck, Siren } from 'lucide-react';
import { centres, doctorById, type DoctorId } from '../data/site';
import { Reveal, Tilt } from './effects';

export function CentreCards() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {centres.map((centre, i) => (
        <Reveal key={centre.number} delay={(i % 3) * 90} variant="zoom" className="h-full">
          <Tilt className="h-full">
          <article className="card-lift group flex h-full flex-col overflow-hidden bg-white border border-line rounded-2xl hover:border-teal-brand">
            <span className="relative block overflow-hidden aspect-[16/9] bg-navy-950">
              <img
                src={centre.image}
                alt={centre.imageAlt}
                width={1280}
                height={720}
                loading="lazy"
                className="card-img h-full w-full object-cover"
              />
              <span className="absolute top-3 left-3 bg-navy-950/80 text-teal-300 font-serif font-semibold text-lg px-3 py-1 rounded-full">
                {centre.number}
              </span>
            </span>
            <span className="flex flex-1 flex-col p-6">
              <h3 className="text-2xl font-semibold group-hover:text-teal-dark">
                <Link to={centre.path} className="block py-1.5 -my-1.5">{centre.title}</Link>
              </h3>
              <p className="mt-3 text-muted">{centre.desc}</p>
              <p className="mt-3 text-sm font-semibold text-navy-900">
                {centre.doctorIds.map((id) => doctorById(id).shortName).join(' · ')}
              </p>
              <span className="mt-auto pt-4 flex flex-wrap gap-x-4 gap-y-1">
                {centre.links.map((link) => (
                  <Link
                    key={link.path + link.label}
                    to={link.path}
                    className="inline-flex items-center gap-1.5 font-semibold text-teal-dark hover:underline underline-offset-4 py-2.5 min-h-[44px]"
                  >
                    {link.label} <ArrowRight className="w-4 h-4" aria-hidden />
                  </Link>
                ))}
              </span>
            </span>
          </article>
          </Tilt>
        </Reveal>
      ))}
    </div>
  );
}

interface Concern {
  id: string;
  label: string;
  centre: string;
  doctorIds: DoctorId[];
  path: string;
  pathLabel: string;
  note: string;
  emergency?: boolean;
}

const concerns: Concern[] = [
  {
    id: 'stroke',
    label: 'Stroke / brain clot',
    centre: 'Stroke & Neurovascular Centre',
    doctorIds: ['nitin'],
    path: '/stroke-treatment',
    pathLabel: 'Stroke treatment',
    note: 'For stroke prevention assessment, artery narrowing, and recovery planning after a stroke.',
    emergency: true,
  },
  {
    id: 'aneurysm',
    label: 'Brain aneurysm',
    centre: 'Cerebrovascular Surgery Centre',
    doctorIds: ['nitin', 'ashvini'],
    path: '/brain-aneurysm',
    pathLabel: 'Brain aneurysm treatment',
    note: 'Coiling, flow-diverting stents and microsurgical clipping are assessed jointly — surgical and endovascular perspectives together.',
  },
  {
    id: 'tumour',
    label: 'Brain tumour',
    centre: 'Brain Tumour Centre',
    doctorIds: ['nitin', 'ashvini'],
    path: '/brain-tumour',
    pathLabel: 'Brain tumour care',
    note: 'MRI review, surgical planning and second opinions — including when observation, not surgery, is the right first step.',
  },
  {
    id: 'spine',
    label: 'Spine / slip disc pain',
    centre: 'Spine Centre',
    doctorIds: ['nitin'],
    path: '/spine-disorders',
    pathLabel: 'Spine disorders',
    note: 'Slip disc, sciatica and spinal stenosis — conservative care first, minimally invasive surgery when needed.',
  },
  {
    id: 'epilepsy',
    label: 'Epilepsy / seizures',
    centre: 'Epilepsy & Epilepsy Surgery Centre',
    doctorIds: ['ashvini'],
    path: '/epilepsy-surgery',
    pathLabel: 'Epilepsy surgery',
    note: 'For seizures that continue despite medicines — pre-surgical evaluation with MRI and EEG review.',
  },
  {
    id: 'child',
    label: 'Child brain / spine concern',
    centre: 'Paediatric Neurosurgery Centre',
    doctorIds: ['ashvini'],
    path: '/pediatric-neurosurgery',
    pathLabel: 'Pediatric neurosurgery',
    note: 'Hydrocephalus, congenital conditions, paediatric tumours and head injury — family-centred care and second opinions.',
  },
  {
    id: 'second-opinion',
    label: 'Second opinion on reports',
    centre: 'Video Consultation — Pan-India',
    doctorIds: ['nitin', 'ashvini'],
    path: '/video-consultation',
    pathLabel: 'Online video consultation',
    note: 'Share your MRI/CT reports before the call and get a clear explanation of options, daily 7–10 PM by prior appointment.',
  },
];

export function SpecialtyNavigator() {
  const [selected, setSelected] = useState<Concern>(concerns[0]);
  const primaryDoctor = doctorById(selected.doctorIds[0]);
  return (
    <div className="bg-navy-900 rounded-3xl p-6 sm:p-10 text-white">
      <h3 className="text-2xl sm:text-3xl font-semibold text-white">What is your concern?</h3>
      <p className="mt-2 text-navy-100 max-w-2xl">
        Choose the closest match and we will point you to the right specialist at 360 Brain &amp; Spine. This is
        guidance to the right consultation — not a diagnosis.
      </p>
      <div className="mt-6 flex flex-wrap gap-2.5" role="group" aria-label="Choose your concern">
        {concerns.map((concern) => (
          <button
            key={concern.id}
            type="button"
            aria-pressed={selected.id === concern.id}
            onClick={() => setSelected(concern)}
            className={`px-4 py-2.5 rounded-full font-semibold text-[15px] min-h-[48px] border transition-colors ${
              selected.id === concern.id
                ? 'bg-teal-brand border-teal-brand text-white'
                : 'bg-navy-800 border-white/15 text-navy-100 hover:border-teal-300 hover:text-white'
            }`}
          >
            {concern.label}
          </button>
        ))}
      </div>
      <div className="mt-6 bg-navy-800 border border-white/10 rounded-2xl p-5 sm:p-6" aria-live="polite">
        <p className="text-sm font-semibold tracking-[0.12em] uppercase text-teal-300">{selected.centre}</p>
        <p className="mt-2 text-xl font-serif font-semibold text-white">
          Consult {selected.doctorIds.map((id) => doctorById(id).shortName).join(' & ')}
        </p>
        <p className="mt-2 text-navy-100">{selected.note}</p>
        {selected.emergency && (
          <p className="mt-3 flex gap-2 text-red-200 font-medium">
            <Siren className="w-5 h-5 shrink-0 mt-0.5" aria-hidden />
            <span>
              Sudden weakness, facial drooping or speech difficulty right now? Call 112 or go to the nearest hospital
              immediately — do not wait for an online consultation.
            </span>
          </p>
        )}
        <div className="mt-5 flex flex-col sm:flex-row gap-3">
          <Link
            to={`/book-appointment?doctor=${primaryDoctor.id}`}
            className="inline-flex items-center justify-center gap-2 bg-teal-brand hover:bg-teal-dark text-white font-semibold px-6 py-3.5 rounded-full min-h-[56px] transition-colors"
          >
            <CalendarCheck className="w-5 h-5" aria-hidden /> Book with {primaryDoctor.shortName}
          </Link>
          <Link
            to={selected.path}
            className="inline-flex items-center justify-center gap-2 border border-white/25 text-white font-semibold px-6 py-3.5 rounded-full min-h-[56px] hover:border-teal-300 hover:text-teal-300 transition-colors"
          >
            {selected.pathLabel} <ArrowRight className="w-4 h-4" aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  );
}
