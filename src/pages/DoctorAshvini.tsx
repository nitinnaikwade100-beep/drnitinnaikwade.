import { Link } from 'react-router';
import { ArrowRight, BookOpen, GraduationCap, Languages, Stethoscope, Video } from 'lucide-react';
import { clinic, doctorById, DISCLAIMER, formatFee, SITE_URL } from '../data/site';
import { Breadcrumbs, CtaBand, EmergencyBanner, JsonLd, SectionHeading } from '../components/layout';

const ashvini = doctorById('ashvini');

const expertise = [
  {
    title: 'Cerebrovascular Neurosurgery',
    desc: 'Microsurgical treatment of brain aneurysms, arteriovenous malformations and intracranial haemorrhage, planned jointly with endovascular options.',
    path: '/brain-aneurysm',
    label: 'Brain aneurysm treatment',
  },
  {
    title: 'Epilepsy Surgery',
    desc: 'Pre-surgical evaluation and surgery for drug-resistant epilepsy — resective surgery, lesionectomy, disconnection procedures and vagus nerve stimulation.',
    path: '/epilepsy-surgery',
    label: 'Epilepsy surgery explained',
  },
  {
    title: 'Pediatric Neurosurgery',
    desc: 'Brain and spine surgery for infants and children — hydrocephalus, tumours, congenital conditions, epilepsy and head injury, protecting development at every step.',
    path: '/pediatric-neurosurgery',
    label: 'Pediatric neurosurgery explained',
  },
  {
    title: 'Microvascular Neurosurgery',
    desc: 'Delicate surgery under the operating microscope around the brain’s smallest vessels and nerves, where precision decides outcomes.',
    path: '/brain-haemorrhage',
    label: 'Brain haemorrhage care',
  },
];

const training = [
  {
    degree: 'MBBS',
    detail: 'Grant Government Medical College & JJ Group of Hospitals, Mumbai.',
  },
  {
    degree: 'MS & DNB (General Surgery)',
    detail: 'KIMS University, Karad, and National Board of Examinations (NBE), Delhi.',
  },
  {
    degree: 'MCh (Neurosurgery)',
    detail: 'Lokmanya Tilak Municipal Medical College, Sion, Mumbai (Maharashtra University of Health Sciences).',
  },
  {
    degree: 'Assistant Professor',
    detail: 'Seth G.S. Medical College & KEM Hospital, Mumbai.',
  },
];

const publications = [
  'Fenestrated A1 segment aneurysm with multiple intracranial aneurysms — case report.',
  'Neurocysticercosis in the third ventricle causing Bruns syndrome — case report.',
  'VP shunt-induced chorea — case report.',
  'Spinal cord compression secondary to spinal extradural myeloid sarcoma in acute myeloid leukaemia — case report.',
  'Duplicate right vertebral artery origin with cryptogenic stroke — case report.',
];

export default function DoctorAshvini() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Physician',
          '@id': ashvini.schemaId,
          name: 'Dr. Ashvini Mahamuni (Naikwade)',
          jobTitle: 'Neurosurgeon | Cerebrovascular, Epilepsy & Pediatric Neurosurgery',
          description:
            'Dr. Ashvini Mahamuni (Naikwade) is a neurosurgeon in Mumbai specialising in cerebrovascular neurosurgery, epilepsy surgery, pediatric neurosurgery and microvascular neurosurgery. MBBS, MS, DNB, MCh Neurosurgery (LTMMC Sion, Mumbai). Consultations by prior appointment, including video consultation across India.',
          image: `${SITE_URL}/images/dr-ashvini.jpg`,
          url: `${SITE_URL}/doctors/dr-ashvini-mahamuni`,
          telephone: '+919823012307',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Mumbai',
            addressRegion: 'Maharashtra',
            addressCountry: 'IN',
          },
          medicalSpecialty: ['https://schema.org/Neurologic', 'https://schema.org/Surgical'],
          availableService: [
            { '@type': 'MedicalTherapy', name: 'Cerebrovascular Neurosurgery' },
            { '@type': 'MedicalTherapy', name: 'Epilepsy Surgery' },
            { '@type': 'MedicalTherapy', name: 'Pediatric Neurosurgery' },
            { '@type': 'MedicalTherapy', name: 'Video Consultation' },
            { '@type': 'MedicalTherapy', name: 'Second Opinion' },
          ],
          knowsLanguage: ['English', 'Marathi', 'Hindi'],
          makesOffer: [
            {
              '@type': 'Offer',
              itemOffered: { '@type': 'Service', name: 'Video Consultation with Dr. Ashvini Mahamuni (Naikwade)' },
              price: ashvini.fees.video,
              priceCurrency: 'INR',
              url: `${SITE_URL}/book-appointment?doctor=ashvini`,
            },
            {
              '@type': 'Offer',
              itemOffered: { '@type': 'Service', name: 'In-Person Consultation with Dr. Ashvini Mahamuni (Naikwade)' },
              price: ashvini.fees['in-person'],
              priceCurrency: 'INR',
              url: `${SITE_URL}/book-appointment?doctor=ashvini`,
            },
          ],
        }}
      />
      <section className="py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', path: '/' },
              { label: 'Our Doctors', path: '/doctors' },
              { label: 'Dr. Ashvini Mahamuni (Naikwade)', path: '/doctors/dr-ashvini-mahamuni' },
            ]}
          />
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-sm font-semibold tracking-[0.14em] uppercase text-teal-brand mb-3">Neurosurgeon</p>
              <h1 className="text-4xl sm:text-5xl font-semibold leading-tight">Dr. Ashvini Mahamuni (Naikwade)</h1>
              <p className="mt-3 text-xl text-teal-dark font-medium">{ashvini.title}</p>
              <div className="prose-medical mt-6 text-ink">
                <p>
                  Dr. Ashvini Mahamuni (Naikwade) is a neurosurgeon based in Mumbai, specialising in cerebrovascular neurosurgery,
                  epilepsy surgery, pediatric neurosurgery and microvascular neurosurgery. She trained at
                  some of Mumbai’s most respected institutions — Grant Government Medical College and JJ Hospital, and
                  MCh Neurosurgery at Lokmanya Tilak Municipal Medical College, Sion.
                </p>
                <blockquote className="border-l-4 border-teal-brand bg-teal-light rounded-r-2xl px-5 py-4 my-6">
                  <p className="text-lg font-medium text-navy-900">
                    “Neurosurgery is not just about operating on the brain, but about restoring thought, function, and
                    hope.”
                  </p>
                </blockquote>
                <p>
                  That philosophy shapes her practice: for a child with uncontrolled seizures, an adult with
                  drug-resistant epilepsy, or a family facing a brain aneurysm, the goal is never surgery for its own
                  sake — it is the safest route back to learning, work, family life and independence. Every case is
                  evaluated in detail, options are explained in simple language, and surgery is advised only when it
                  clearly helps.
                </p>
                <p>
                  She practises alongside her husband,{' '}
                  <Link to="/doctors/dr-nitin-naikwade" className="font-semibold text-teal-dark hover:underline underline-offset-4">
                    Dr. Nitin Naikwade
                  </Link>
                  , a hybrid neurosurgeon and neuroendovascular specialist. Together, their combined expertise spans
                  open microsurgery and endovascular intervention, so complex cerebrovascular cases benefit from both
                  perspectives under one roof.
                </p>
              </div>
              <div className="mt-8 space-y-4">
                <div className="flex gap-4 items-start bg-surface border border-line rounded-2xl p-5">
                  <Stethoscope className="w-8 h-8 text-teal-brand shrink-0" aria-hidden />
                  <div>
                    <p className="font-semibold text-navy-900">Clinical Focus</p>
                    <p className="text-muted mt-1">
                      Cerebrovascular neurosurgery (aneurysm, AVM, haemorrhage), epilepsy surgery, pediatric
                      neurosurgery and microvascular neurosurgery.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 items-start bg-surface border border-line rounded-2xl p-5">
                  <Languages className="w-8 h-8 text-teal-brand shrink-0" aria-hidden />
                  <div>
                    <p className="font-semibold text-navy-900">Languages</p>
                    <p className="text-muted mt-1">English, Marathi and Hindi — so patients and families can discuss their condition in the language they are most comfortable in.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start bg-surface border border-line rounded-2xl p-5">
                  <Video className="w-8 h-8 text-teal-brand shrink-0" aria-hidden />
                  <div>
                    <p className="font-semibold text-navy-900">Consultations</p>
                    <p className="text-muted mt-1">
                      In-person OPD at {clinic.addressOneLine}. OPD timing: {ashvini.opd}. {clinic.sundayNote}. Video
                      consultation across India by prior appointment. Share scans and reports on WhatsApp before your
                      consultation.
                    </p>
                    <p className="mt-3 font-semibold text-navy-900">
                      Video {formatFee(ashvini.fees.video)} · In-person {formatFee(ashvini.fees['in-person'])}
                    </p>
                    <Link
                      to="/book-appointment?doctor=ashvini"
                      className="mt-2 inline-block font-semibold text-teal-dark hover:underline underline-offset-4"
                    >
                      Book a consultation with Dr. Ashvini Mahamuni
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <img
                src={ashvini.photo}
                alt={ashvini.photoAlt}
                width={900}
                height={1125}
                fetchPriority="high"
                className="w-full max-w-md mx-auto lg:max-w-none aspect-[4/5] object-cover object-top rounded-3xl"
              />
              <h2 className="text-2xl font-semibold mt-10 mb-5 flex items-center gap-2">
                <GraduationCap className="w-7 h-7 text-teal-brand" aria-hidden /> Qualifications & Training
              </h2>
              <ol className="space-y-3">
                {training.map((t) => (
                  <li key={t.degree} className="border border-line rounded-xl px-4 py-3.5 bg-white">
                    <span className="block font-semibold text-navy-900">{t.degree}</span>
                    <span className="block text-muted mt-0.5">{t.detail}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-muted">MMC Reg. No. 2017020217</p>
            </div>
          </div>
          <div className="mt-12 max-w-4xl">
            <EmergencyBanner compact />
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeading
            eyebrow="Areas of Expertise"
            title="Specialist Care, Explained Simply"
            intro="Focused expertise in four areas of neurosurgery, with treatment plans explained in English, Marathi or Hindi."
          />
          <div className="grid sm:grid-cols-2 gap-5">
            {expertise.map((e) => (
              <div key={e.title} className="card-lift bg-white border border-line rounded-2xl p-6 hover:border-teal-brand">
                <h3 className="text-xl font-semibold">{e.title}</h3>
                <p className="mt-2 text-muted">{e.desc}</p>
                <Link to={e.path} className="mt-4 inline-flex items-center gap-1.5 font-semibold text-teal-dark hover:underline underline-offset-4 py-2.5 min-h-[44px]">
                  {e.label} <ArrowRight className="w-4 h-4" aria-hidden />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-semibold mb-5 flex items-center gap-2">
              <BookOpen className="w-7 h-7 text-teal-brand" aria-hidden /> Publications
            </h2>
            <p className="text-muted mb-5">
              Published case reports reflecting her academic interest in cerebrovascular, pediatric and complex
              neurosurgical conditions:
            </p>
            <ul className="space-y-3">
              {publications.map((p) => (
                <li key={p} className="border border-line rounded-xl px-4 py-3.5 bg-white text-ink">{p}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-3xl font-semibold mb-5">Consult Dr. Ashvini Mahamuni</h2>
            <p className="text-muted">
              For epilepsy that medicines are not controlling, a child with a brain or spine condition, or a
              cerebrovascular problem needing a surgical opinion — in person in Mumbai, or by video consultation from
              anywhere in India, by prior appointment.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Link
                to="/book-appointment?doctor=ashvini"
                className="inline-flex items-center justify-center bg-teal-brand hover:bg-teal-dark text-white font-semibold px-6 py-3.5 rounded-full min-h-[56px] transition-colors"
              >
                Book Consultation
              </Link>
              <Link
                to="/video-consultation"
                className="inline-flex items-center justify-center border border-navy-900 text-navy-900 font-semibold px-6 py-3.5 rounded-full min-h-[56px] hover:bg-navy-50 transition-colors"
              >
                How Video Consultation Works
              </Link>
            </div>
            <p className="mt-8 text-sm text-muted border-t border-line pt-5">{DISCLAIMER}</p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
