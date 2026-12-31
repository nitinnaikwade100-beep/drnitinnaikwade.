import { Link } from 'react-router';
import { GraduationCap, Stethoscope, Video } from 'lucide-react';
import { clinic, doctor, doctorById, expertiseAreas, formatFee } from '../data/site';
import { Breadcrumbs, CtaBand, SectionHeading, LinkedInCard } from '../components/layout';

export default function DoctorNitin() {
  return (
    <>
      <section className="py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', path: '/' },
              { label: 'Our Doctors', path: '/doctors' },
              { label: 'Dr. Nitin Naikwade', path: '/doctors/dr-nitin-naikwade' },
            ]}
          />
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-sm font-semibold tracking-[0.14em] uppercase text-teal-brand mb-3">Hybrid Neurosurgeon</p>
              <h1 className="text-4xl sm:text-5xl font-semibold leading-tight">Dr. Nitin Naikwade</h1>
              <p className="mt-3 text-xl text-teal-dark font-medium">{doctor.title}</p>
              <div className="prose-medical mt-6 text-ink">
                <p>
                  Dr. Nitin Naikwade is a hybrid neurosurgeon based in Mumbai, dual-trained in open microsurgical
                  neurosurgery and neuroendovascular intervention. His practice focuses on diseases of the brain and
                  its blood vessels — stroke, brain aneurysms, brain haemorrhage, arteriovenous malformations and
                  other cerebrovascular disorders — along with brain tumours and complex spine conditions.
                </p>
                <p>
                  The hybrid approach matters because many of these conditions can be treated in two fundamentally
                  different ways: through open surgery, or from inside the blood vessel using catheters. A specialist
                  trained in only one technique will naturally favour it. Dr. Naikwade evaluates every case with both
                  options in hand, and recommends the approach that is safest for the patient’s specific anatomy.
                </p>
                <p>
                  For patients outside Mumbai, he offers video consultations and second opinions across India, daily
                  7–10 PM by prior appointment — so families can understand their reports and options before deciding
                  to travel for treatment.
                </p>
                <p>
                  He practises alongside his wife,{' '}
                  <Link to="/doctors/dr-ashvini-mahamuni" className="font-semibold text-teal-dark hover:underline underline-offset-4">
                    Dr. Ashvini Mahamuni (Naikwade)
                  </Link>
                  , a neurosurgeon specialising in cerebrovascular, epilepsy, pediatric and microvascular neurosurgery —
                  together covering the full spectrum of brain, spine and cerebrovascular care.
                </p>
              </div>
              <div className="mt-8 space-y-4">
                <div className="flex gap-4 items-start bg-surface border border-line rounded-2xl p-5">
                  <GraduationCap className="w-8 h-8 text-teal-brand shrink-0" aria-hidden />
                  <div>
                    <p className="font-semibold text-navy-900">Qualifications & Training</p>
                    <p className="text-muted mt-1">
                      {doctor.qualifications}. MCh Neurosurgery from Lokmanya Tilak Municipal Medical College, Sion,
                      Mumbai. {doctor.fellowship} under Dr Nitin Dange. {doctor.registration}.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 items-start bg-surface border border-line rounded-2xl p-5">
                  <Stethoscope className="w-8 h-8 text-teal-brand shrink-0" aria-hidden />
                  <div>
                    <p className="font-semibold text-navy-900">Clinical Focus</p>
                    <p className="text-muted mt-1">
                      Stroke management and mechanical thrombectomy, brain aneurysm coiling and clipping, intracranial
                      haemorrhage, cerebrovascular disorders, minimally invasive neurosurgery and complex spine
                      disorders.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 items-start bg-surface border border-line rounded-2xl p-5">
                  <Video className="w-8 h-8 text-teal-brand shrink-0" aria-hidden />
                  <div>
                    <p className="font-semibold text-navy-900">Consultations</p>
                    <p className="text-muted mt-1">
                      In-person OPD at {clinic.addressOneLine}. OPD timing: {doctorById('nitin').opd}.{' '}
                      {clinic.sundayNote}. Video consultation across India, daily 7–10 PM IST, by prior appointment.
                    </p>
                    <p className="mt-3 font-semibold text-navy-900">
                      Video {formatFee(doctorById('nitin').fees.video)} · In-person{' '}
                      {formatFee(doctorById('nitin').fees['in-person'])}
                    </p>
                    <Link to="/book-appointment?doctor=nitin" className="mt-2 inline-block font-semibold text-teal-dark hover:underline underline-offset-4">
                      Book an appointment with Dr. Nitin Naikwade
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <img
                src="/images/dr-nitin-whitecoat.jpg"
                alt={doctor.photoAlt}
                width={900}
                height={1100}
                className="w-full max-w-md mx-auto lg:max-w-none aspect-[4/5] object-cover object-top rounded-3xl"
              />
              <h2 className="text-2xl font-semibold mt-10 mb-5">Areas of Expertise</h2>
              <ul className="grid sm:grid-cols-2 gap-3">
                {expertiseAreas.map((area) => (
                  <li key={area} className="border border-line rounded-xl px-4 py-3.5 font-medium bg-white">{area}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className="py-14 bg-surface">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeading
            eyebrow="Patient Education"
            title="Explaining Brain Health in Simple Language"
            intro="Through Instagram reels and articles, Dr. Naikwade explains stroke, aneurysm and spine conditions in simple English and Marathi — so patients and families can make informed decisions without fear or confusion."
          />
          <div className="flex flex-col sm:flex-row gap-3">
            <Link to="/videos" className="inline-flex items-center justify-center bg-navy-900 text-white font-semibold px-6 py-3.5 rounded-full min-h-[56px] hover:bg-navy-800">
              Watch patient education videos
            </Link>
            <Link to="/patient-education" className="inline-flex items-center justify-center border border-navy-900 text-navy-900 font-semibold px-6 py-3.5 rounded-full min-h-[56px] hover:bg-navy-50">
              Read articles
            </Link>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pb-14">
          <div className="max-w-2xl">
            <LinkedInCard />
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
