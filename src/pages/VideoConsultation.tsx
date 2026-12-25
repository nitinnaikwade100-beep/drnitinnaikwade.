import { CheckCircle2, FileText, MonitorSmartphone, ShieldCheck } from 'lucide-react';
import { Breadcrumbs, EmergencyBanner, FaqList, JsonLd, SectionHeading, faqSchema } from '../components/layout';
import BookingForm from '../components/BookingForm';
import { doctors, formatFee } from '../data/site';

const faqs = [
  {
    q: 'Who is video consultation suitable for?',
    a: 'Second opinions on MRI/CT reports, brain aneurysm or AVM found on a scan, spine MRI review, follow-up after treatment, and deciding whether you need to travel to Mumbai. It is not suitable for emergencies — stroke symptoms, sudden severe headache, seizures or unconsciousness need immediate hospital care (call 112).',
  },
  {
    q: 'What should I keep ready?',
    a: 'Your MRI/CT images and reports, discharge summaries, current prescription and medicine list, and your questions written down. Share reports on WhatsApp before the call so consultation time is used for discussion, not file transfer.',
  },
  {
    q: 'How do I join the video call?',
    a: 'After your slot is confirmed on WhatsApp, you will receive simple joining instructions there. Keep a charged phone with a stable internet connection, sit in a quiet, well-lit place, and keep a family member nearby if you wish.',
  },
  {
    q: 'Can a prescription be given on video consultation?',
    a: 'Where clinically appropriate and permitted under Indian telemedicine guidelines, Dr. Naikwade may advise medicines and investigations after the consultation. Some conditions require in-person examination before any prescription; this will be explained clearly.',
  },
  {
    q: 'What if I need surgery?',
    a: 'The consultation will explain whether surgery or an endovascular procedure is needed, what it involves, and the plan for evaluation in Mumbai. Many patients learn that travel is not needed at all, or can plan it calmly with full information.',
  },
];

export default function VideoConsultation() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-navy-950 text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 lg:py-20">
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Video Consultation', path: '/video-consultation' }]} dark />
          <p className="text-sm font-semibold tracking-[0.14em] uppercase text-teal-300 mb-4">
            Online Video Consultation · Pan-India · Daily 7–10 PM
          </p>
          <h1 className="text-4xl sm:text-5xl font-semibold leading-tight text-white max-w-3xl">
            Expert Neurosurgical Consultation. Wherever You Are in India.
          </h1>
          <p className="mt-5 text-lg sm:text-xl text-navy-100 max-w-3xl leading-relaxed">
            Consult Dr. Nitin Naikwade, hybrid neurosurgeon and neuroendovascular specialist, from your home. By prior
            appointment only — book a 30-minute slot, share your reports, and get a clear plan.
          </p>
          <div className="mt-8 grid max-w-3xl gap-3 sm:grid-cols-2">
            {doctors.map((d) => (
              <div key={d.id} className="rounded-2xl border border-white/15 bg-white/10 px-5 py-4">
                <p className="font-semibold text-white">{d.name}</p>
                <p className="mt-1 text-navy-100">
                  Video consultation fee: <span className="font-bold text-white">{formatFee(d.fees.video)}</span>
                </p>
              </div>
            ))}
          </div>
          <div className="mt-8 max-w-3xl">
            <EmergencyBanner compact />
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeading eyebrow="How It Works" title="Three Simple Steps" />
          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                Icon: MonitorSmartphone,
                title: '1. Book Your Slot',
                desc: 'Pick a doctor, date and 30-minute slot between 7:00 and 9:30 PM. Pay securely online when the payment option is shown, or book on WhatsApp without paying online.',
              },
              {
                Icon: FileText,
                title: '2. Share Your Reports',
                desc: 'Send MRI/CT images and reports, discharge summaries and your current medicines on WhatsApp before the call, so the consultation focuses on answers.',
              },
              {
                Icon: CheckCircle2,
                title: '3. Consult & Get a Plan',
                desc: 'A clear explanation of your condition and options, what treatment (if any) is needed, and next steps — including follow-up and whether travel to Mumbai is required.',
              },
            ].map(({ Icon, title, desc }) => (
              <div key={title} className="border border-line rounded-3xl p-7 bg-white">
                <Icon className="w-9 h-9 text-teal-brand" aria-hidden />
                <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-muted">{desc}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-12 mt-16 items-start">
            <div>
              <h2 className="text-3xl font-semibold mb-5">Who Video Consultation Is For</h2>
              <ul className="space-y-3">
                {[
                  'Brain aneurysm, AVM or tumour found on a scan — understand options before deciding',
                  'Second opinion before brain or spine surgery advised elsewhere',
                  'Spine MRI review for slip disc, sciatica or stenosis',
                  'Post-treatment follow-up and report review',
                  'Families deciding whether travel to Mumbai is necessary',
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <CheckCircle2 className="w-6 h-6 text-teal-brand shrink-0" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <h2 className="text-3xl font-semibold mt-12 mb-5">Keep Ready Before Your Call</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>MRI / CT images and written reports</li>
                <li>Discharge summary, if previously admitted or operated</li>
                <li>Current medicines list</li>
                <li>Your questions, written down</li>
                <li>A quiet, well-lit place with stable internet</li>
              </ul>

              <div className="mt-10 bg-surface border border-line rounded-2xl p-6 flex gap-4">
                <ShieldCheck className="w-8 h-8 text-teal-brand shrink-0" aria-hidden />
                <div>
                  <h3 className="text-lg font-semibold">Consent & Telemedicine Notes</h3>
                  <p className="mt-2 text-muted">
                    By booking, you consent to a telemedicine consultation with Dr. Nitin Naikwade (MBBS, MS, DNB, MCh
                    Neurosurgery; Fellowship in Neuroendovascular Intervention), conducted as per Indian Telemedicine
                    Practice Guidelines. Video consultation has limitations — physical examination is not possible —
                    and is not appropriate for emergencies. Your reports shared on WhatsApp are used only for your
                    consultation. Diagnosis and prescribing remain the treating doctor’s responsibility; no
                    automated diagnosis is generated.
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-white border border-line rounded-3xl p-6 sm:p-8 shadow-sm lg:sticky lg:top-24">
              <h2 className="text-2xl font-semibold mb-1">Book Video Consultation</h2>
              <p className="text-muted mb-6">Daily 7–10 PM IST · By prior appointment · Confirmed on WhatsApp</p>
              <BookingForm defaultType="Video Consultation" />
            </div>
          </div>

          <div className="max-w-4xl mt-16">
            <h2 className="text-3xl font-semibold mb-5">Frequently Asked Questions</h2>
            <FaqList faqs={faqs} />
          </div>
        </div>
      </section>
    </>
  );
}
