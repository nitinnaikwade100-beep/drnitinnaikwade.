import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { consultationFees, doctor, doctors, formatFee } from '../data/site';
import { Breadcrumbs, CtaBand, EmergencyBanner } from '../components/layout';

const LAST_UPDATED = '26 December 2026';

interface LegalSection {
  heading: string;
  paragraphs?: ReactNode[];
  bullets?: ReactNode[];
}

interface LegalDoc {
  path: string;
  label: string;
  title: string;
  intro: string;
  sections: LegalSection[];
}

const contactLine = (
  <>
    You can reach us on WhatsApp or phone at{' '}
    <a href={doctor.phoneHref}>{doctor.phoneDisplay}</a>, or by email at{' '}
    <a href={`mailto:${doctor.email}`}>{doctor.email}</a>.
  </>
);

const privacyPolicy: LegalDoc = {
  path: '/privacy-policy',
  label: 'Privacy Policy',
  title: 'Privacy Policy',
  intro:
    'This policy explains, in plain language, what personal information 360 Brain & Spine collects through this website and our consultation booking, why we collect it, and the choices you have. It is written with India’s Digital Personal Data Protection Act, 2023 (DPDP Act) in mind.',
  sections: [
    {
      heading: 'Who we are',
      paragraphs: [
        <>
          360 Brain &amp; Spine is the neurosurgical and neurovascular practice of {doctors[0].name} and{' '}
          {doctors[1].name}, based in Mumbai, Maharashtra, India. We offer in-person consultation in Mumbai by prior
          appointment and video consultation across India, daily 7–10 PM IST. {contactLine}
        </>,
      ],
    },
    {
      heading: 'Information we collect',
      bullets: [
        <>
          <strong>Booking details:</strong> your name, phone/WhatsApp number, the doctor and consultation type you
          choose, your preferred date and time slot, and a short description of your health concern that you type
          into the booking form.
        </>,
        <>
          <strong>Medical information you share:</strong> reports, scans and history that you send us on WhatsApp or
          email for your consultation or a second opinion.
        </>,
        <>
          <strong>Payment information:</strong> if you pay online, payment is processed by Razorpay. We receive
          confirmation of payment (such as a payment reference and amount); we do not collect or store your card
          number, UPI PIN or bank credentials.
        </>,
        <>
          <strong>Website usage data:</strong> Google Analytics cookies and similar technologies tell us, in
          aggregate, how many people visit the site, which pages they read and roughly where visits come from. This
          helps us improve patient education. It is not used to identify you personally.
        </>,
      ],
    },
    {
      heading: 'How we use your information',
      bullets: [
        'To schedule, confirm and conduct your consultation, and to communicate with you about it on WhatsApp, phone or email.',
        'To review your reports and provide medical advice, a treatment plan or a second opinion.',
        'To process consultation fees and refunds through Razorpay.',
        'To understand, in aggregate, how the website is used so we can improve it.',
        'To meet legal, tax and medical-record obligations under Indian law.',
      ],
      paragraphs: [
        'We do not sell your personal information. We do not use your medical information for advertising.',
      ],
    },
    {
      heading: 'Medical records and confidentiality',
      paragraphs: [
        'Reports and clinical details you share are treated as confidential medical information. Access is limited to the treating team involved in your care. We keep consultation records only for as long as needed for your care and to meet legal and professional obligations, and we take reasonable technical and organisational steps to protect them.',
        'Please share reports only through the WhatsApp number and email address shown on this website. Avoid sending sensitive medical documents through public social-media comments or messages.',
      ],
    },
    {
      heading: 'Third-party services we rely on',
      bullets: [
        <>
          <strong>Razorpay</strong> — online payment processing (UPI, cards, netbanking) and refunds.
        </>,
        <>
          <strong>WhatsApp (Meta)</strong> — booking confirmation, report sharing and consultation communication.
          Messages you send on WhatsApp are also subject to WhatsApp’s own privacy policy.
        </>,
        <>
          <strong>Google Analytics</strong> — aggregate website-usage measurement using cookies. You can block or
          delete cookies in your browser settings; the website will still work.
        </>,
        <>
          <strong>Our website host</strong> — standard server logs (such as IP address and browser type) needed to
          serve and secure the site.
        </>,
      ],
      paragraphs: [
        'These providers process data only to provide their service to us, under their own privacy policies and applicable law.',
      ],
    },
    {
      heading: 'Your rights',
      paragraphs: [
        'Under the DPDP Act, 2023, you may ask us to access, correct or delete the personal information we hold about you, and you may withdraw consent for processing that is based on your consent (for example, marketing messages, if any). Withdrawal does not affect processing already done, and some records must be retained where the law or medical-record rules require it.',
        <>To make a request, or if you have a privacy concern or grievance, contact us: {contactLine} We will respond within a reasonable time.</>,
      ],
    },
    {
      heading: 'Children',
      paragraphs: [
        'Consultations for children are booked by a parent or legal guardian, whose contact details we collect for scheduling and communication. We collect a child’s medical information only as needed for the child’s care, with the guardian’s involvement.',
      ],
    },
    {
      heading: 'Changes to this policy',
      paragraphs: [
        'We may update this policy as our services or the law change. The current version, with its last-updated date, will always be on this page. Continued use of the website or booking a consultation after an update means you accept the updated policy.',
      ],
    },
  ],
};

const terms: LegalDoc = {
  path: '/terms-and-conditions',
  label: 'Terms & Conditions',
  title: 'Terms & Conditions',
  intro:
    'These terms apply when you use the 360 Brain & Spine website and when you book an in-person or video consultation with us. By booking a consultation, you agree to these terms and to our Privacy Policy and Refund & Cancellation Policy.',
  sections: [
    {
      heading: 'Not for emergencies',
      paragraphs: [
        'Our consultations are by prior appointment and are not emergency care. If you have sudden weakness of the face, arm or leg, difficulty speaking, sudden loss of vision, a seizure, loss of consciousness, or a sudden severe headache, call 112 or go to the nearest hospital immediately. Do not wait for an online consultation.',
      ],
    },
    {
      heading: 'Appointments',
      bullets: [
        'Consultations are by prior appointment only. Video consultations are offered daily between 7–10 PM IST in 30-minute slots, subject to availability.',
        'A booking request made on this website is confirmed only when we confirm it on WhatsApp. Please keep your phone reachable so we can confirm or, if needed, offer another slot.',
        'In-person consultation is in Mumbai by prior appointment; the clinic location is shared when your appointment is confirmed.',
        'Please join or arrive on time. If you are running late, message us on WhatsApp; a late start may shorten the consultation.',
      ],
    },
    {
      heading: 'Video consultation (telemedicine) — consent and limits',
      paragraphs: [
        'By booking a video consultation, you consent to receiving medical advice over a video/phone connection, in line with India’s Telemedicine Practice Guidelines. Please note its limits:',
      ],
      bullets: [
        'The doctor cannot physically examine you. Advice is based on the history you give and the reports and scans you share.',
        'The doctor may advise an in-person examination, tests or scans before a final opinion, and may decline to prescribe certain medicines over telemedicine where the guidelines or clinical judgement require an in-person visit.',
        'A second opinion is only as complete as the records provided. Please share clear copies of relevant reports and scan images before the consultation.',
        'You are responsible for a stable internet connection, a quiet private setting, and for confirming your identity if asked.',
      ],
    },
    {
      heading: 'Consultation fees and payment',
      paragraphs: ['Current consultation fees are:'],
      bullets: [
        <>
          {doctors[0].name}: video {formatFee(consultationFees.nitin.video)}; in-person{' '}
          {formatFee(consultationFees.nitin['in-person'])}.
        </>,
        <>
          {doctors[1].name}: video {formatFee(consultationFees.ashvini.video)}; in-person{' '}
          {formatFee(consultationFees.ashvini['in-person'])}.
        </>,
        'Fees cover the consultation itself. Investigations, medicines, hospital charges and procedures, if advised, are separate.',
        'Online payment, where shown, is processed securely by Razorpay (UPI, cards, netbanking). You may also book on WhatsApp without paying online, where that option is offered.',
        <>
          Rescheduling, cancellation and refunds follow our{' '}
          <Link to="/refund-cancellation-policy">Refund &amp; Cancellation Policy</Link>.
        </>,
      ],
    },
    {
      heading: 'Your responsibilities',
      bullets: [
        'Give accurate and complete information about symptoms, medical history, medicines and allergies, and share relevant reports.',
        'Tell the doctor about any change in your condition, especially new or worsening symptoms, and seek emergency care where needed instead of waiting for a scheduled consultation.',
        'Follow medical advice as discussed, and clarify anything you do not understand during the consultation.',
        'Do not record or share the consultation, or the doctor’s advice given to you, as advice for another person. Every patient is different.',
      ],
    },
    {
      heading: 'Website content',
      paragraphs: [
        'Articles, videos and condition pages on this website are for patient education. They are general information, not medical advice for your specific case, and not a substitute for a clinical evaluation. Treatment decisions are made only after a detailed assessment of the individual patient.',
      ],
    },
    {
      heading: 'Intellectual property',
      paragraphs: [
        'The content, logo and design of this website belong to 360 Brain & Spine unless stated otherwise. You may read and share links to our pages for personal, non-commercial use; please do not copy or republish our content as your own.',
      ],
    },
    {
      heading: 'Liability',
      paragraphs: [
        'We take reasonable care to keep website information accurate and the booking service working, but we cannot guarantee the website will always be available or error-free. Nothing in these terms limits liability that cannot be limited under Indian law, including liability arising from medical negligence, which is governed by applicable professional and legal standards.',
      ],
    },
    {
      heading: 'Changes, governing law and jurisdiction',
      paragraphs: [
        'We may update these terms and fees from time to time; the version on this page at the time of your booking applies to that booking. These terms are governed by the laws of India, and disputes are subject to the jurisdiction of the courts in Mumbai, Maharashtra.',
        <>Questions about these terms? {contactLine}</>,
      ],
    },
  ],
};

const refundPolicy: LegalDoc = {
  path: '/refund-cancellation-policy',
  label: 'Refund & Cancellation Policy',
  title: 'Refund & Cancellation Policy',
  intro:
    'We know plans change, and occasionally a doctor’s emergency changes ours. This policy explains how rescheduling, cancellation and refunds work for consultations booked with 360 Brain & Spine.',
  sections: [
    {
      heading: 'Consultation fees covered by this policy',
      paragraphs: ['This policy applies to the following consultation fees, whether paid online through Razorpay or confirmed on WhatsApp:'],
      bullets: [
        <>
          {doctors[0].name}: video {formatFee(consultationFees.nitin.video)}; in-person{' '}
          {formatFee(consultationFees.nitin['in-person'])}.
        </>,
        <>
          {doctors[1].name}: video {formatFee(consultationFees.ashvini.video)}; in-person{' '}
          {formatFee(consultationFees.ashvini['in-person'])}.
        </>,
      ],
    },
    {
      heading: 'Rescheduling by you',
      bullets: [
        'You may request one free reschedule of your appointment, as long as you message us on WhatsApp at least 4 hours before your scheduled slot.',
        'The rescheduled slot is subject to availability within our consultation hours (video consultation daily 7–10 PM IST).',
      ],
    },
    {
      heading: 'Cancellation by you',
      bullets: [
        'If you cancel at least 4 hours before your slot, you may choose a free reschedule (as above) or a full refund of any consultation fee paid online.',
        'If you cancel less than 4 hours before your slot, or do not attend (no-show), the consultation fee may be retained, because that slot was reserved for you and could not be offered to another patient.',
      ],
    },
    {
      heading: 'Cancellation by us',
      paragraphs: [
        'If the doctor has to cancel — for example, due to an emergency surgery — we will inform you on WhatsApp as early as possible. You may choose a new slot or a full refund of the consultation fee paid online, whichever you prefer.',
        'The same applies if a video consultation cannot take place because of a technical failure at our end.',
      ],
    },
    {
      heading: 'How refunds are paid',
      bullets: [
        'Approved refunds are returned to the original payment method through Razorpay (the same UPI account, card or bank account you paid from).',
        'Refunds are typically credited within 5–7 business days of approval; the exact time depends on your bank or payment provider.',
        'We cannot refund to a different account or in cash.',
      ],
    },
    {
      heading: 'How to request a reschedule, cancellation or refund',
      paragraphs: [
        <>
          Message us on WhatsApp at <a href={doctor.whatsapp}>{doctor.phoneDisplay}</a> or email{' '}
          <a href={`mailto:${doctor.email}`}>{doctor.email}</a> with your name, appointment date and slot, and your
          booking reference or payment ID if you paid online. We will confirm the reschedule or refund on WhatsApp.
        </>,
      ],
    },
    {
      heading: 'What is not refundable',
      bullets: [
        'A consultation that has already taken place.',
        'Fees for investigations, medicines, hospital services or procedures, which are charged separately by the respective providers and follow their policies.',
      ],
    },
  ],
};

function LegalShell({ doc }: { doc: LegalDoc }) {
  const others = [privacyPolicy, terms, refundPolicy].filter((d) => d.path !== doc.path);
  return (
    <>
      <section className="py-10 sm:py-16">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: doc.label, path: doc.path }]} />
          <p className="text-sm font-semibold tracking-[0.14em] uppercase mb-3 text-teal-brand">
            360 Brain &amp; Spine · Legal
          </p>
          <h1 className="text-4xl sm:text-[2.75rem] font-semibold leading-tight">{doc.title}</h1>
          <p className="mt-4 text-muted">Last updated: {LAST_UPDATED}</p>
          <p className="mt-6 text-lg">{doc.intro}</p>
          <div className="prose-medical mt-4 text-[17px] leading-relaxed">
            {doc.sections.map((section) => (
              <div key={section.heading}>
                <h2 className="text-2xl sm:text-3xl font-semibold mt-10 mb-4">{section.heading}</h2>
                {section.paragraphs?.map((p, i) => <p key={i}>{p}</p>)}
                {section.bullets && (
                  <ul>
                    {section.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
          <div className="mt-12 border border-line rounded-3xl p-6 sm:p-7 bg-white">
            <h2 className="text-xl font-semibold">Related policies</h2>
            <ul className="mt-3 space-y-1">
              {others.map((d) => (
                <li key={d.path}>
                  <Link
                    to={d.path}
                    className="inline-flex items-center min-h-[44px] py-2 font-semibold text-teal-dark hover:underline underline-offset-4"
                  >
                    {d.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-8">
            <EmergencyBanner compact />
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

export function PrivacyPolicy() {
  return <LegalShell doc={privacyPolicy} />;
}

export function TermsAndConditions() {
  return <LegalShell doc={terms} />;
}

export function RefundCancellationPolicy() {
  return <LegalShell doc={refundPolicy} />;
}
