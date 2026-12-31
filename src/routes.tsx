import { lazy, type ComponentType } from 'react';
import { conditions, reels } from './data/site';
import { articles } from './data/articles';

export interface RouteDef {
  path: string;
  title: string;
  description: string;
  component: ComponentType;
  priority: string;
}

const Home = lazy(() => import('./pages/Home'));
const Doctors = lazy(() => import('./pages/Doctors'));
const DoctorNitin = lazy(() => import('./pages/DoctorNitin'));
const DoctorAshvini = lazy(() => import('./pages/DoctorAshvini'));
const Conditions = lazy(() => import('./pages/Conditions'));
const ConditionPage = lazy(() => import('./pages/ConditionPage'));
const PatientEducation = lazy(() => import('./pages/PatientEducation'));

const ArticlePage = lazy(() => import('./pages/ArticlePage'));
const Videos = lazy(() => import('./pages/Videos'));
const VideoPage = lazy(() => import('./pages/VideoPage'));
const BookAppointment = lazy(() => import('./pages/BookAppointment'));
const VideoConsultation = lazy(() => import('./pages/VideoConsultation'));
const Contact = lazy(() => import('./pages/Contact'));
const PrivacyPolicy = lazy(() =>
  import('./pages/Legal').then((m) => ({ default: m.PrivacyPolicy })),
);
const TermsAndConditions = lazy(() =>
  import('./pages/Legal').then((m) => ({ default: m.TermsAndConditions })),
);
const RefundCancellationPolicy = lazy(() =>
  import('./pages/Legal').then((m) => ({ default: m.RefundCancellationPolicy })),
);
const NotFound = lazy(() => import('./pages/NotFound'));

const conditionMeta: Record<string, { title: string; description: string }> = {
  'stroke-treatment': {
    title: 'Stroke Treatment in Mumbai | Thrombolysis & Thrombectomy — 360 Brain & Spine',
    description:
      'Emergency stroke treatment in Mumbai by hybrid neurosurgeon Dr. Nitin Naikwade: clot-busting medicine, mechanical thrombectomy and brain stenting. Know the BE-FAST warning signs and golden hour.',
  },
  'brain-aneurysm': {
    title: 'Brain Aneurysm Treatment in Mumbai | Coiling & Clipping — 360 Brain & Spine',
    description:
      'Brain aneurysm diagnosis and treatment in Mumbai: endovascular coiling, flow-diverting stents and microsurgical clipping by a dual-trained hybrid neurosurgeon. Second opinions across India.',
  },
  'brain-haemorrhage': {
    title: 'Brain Haemorrhage Treatment in Mumbai | 360 Brain & Spine',
    description:
      'Brain haemorrhage (intracerebral bleed) care in Mumbai: ICU management, surgical clot removal and endovascular treatment of aneurysm/AVM causes by Dr. Nitin Naikwade.',
  },
  'neuroendovascular-surgery': {
    title: 'Neuroendovascular Surgery in Mumbai | Cerebral Angiography, Coiling, Embolization — 360 Brain & Spine',
    description:
      'Minimally invasive neuroendovascular surgery in Mumbai by SNVI fellow Dr. Nitin Naikwade: cerebral angiography, aneurysm coiling, AVM embolization, brain angioplasty and stenting.',
  },
  'mechanical-thrombectomy': {
    title: 'Mechanical Thrombectomy in Mumbai | Emergency Stroke Clot Removal — 360 Brain & Spine',
    description:
      'Mechanical thrombectomy for acute stroke in Mumbai: catheter-based removal of large brain clots within 6–24 hours in selected patients. Time windows, risks and what families must do.',
  },
  'spine-disorders': {
    title: 'Spine Disorders & Spine Surgery Consultation in Mumbai | 360 Brain & Spine',
    description:
      'Slip disc, sciatica, spinal stenosis and complex spine disorders: conservative care first, minimally invasive spine surgery when needed. Spine MRI second opinions by video consultation.',
  },
  'epilepsy-surgery': {
    title: 'Epilepsy Surgery in Mumbai | Drug-Resistant Epilepsy — 360 Brain & Spine',
    description:
      'Epilepsy surgery evaluation in Mumbai by neurosurgeon Dr. Ashvini Mahamuni (Naikwade): resective surgery, lesionectomy, VNS for seizures not controlled by medicines. Video consultation across India.',
  },
  'brain-tumour': {
    title: 'Brain Tumour Treatment in Mumbai | Surgery & Second Opinion — 360 Brain & Spine',
    description:
      'Brain tumour evaluation and treatment in Mumbai at 360 Brain & Spine: MRI review, microsurgical removal, biopsy, embolization and second opinions by Dr. Nitin Naikwade & Dr. Ashvini Mahamuni (Naikwade). Video consultation across India.',
  },
  'pediatric-neurosurgery': {
    title: 'Pediatric Neurosurgery in Mumbai | Child Brain & Spine Surgery — 360 Brain & Spine',
    description:
      'Pediatric neurosurgery in Mumbai by Dr. Ashvini Mahamuni (Naikwade): hydrocephalus, brain tumours, congenital conditions, pediatric epilepsy and head injury care for infants and children.',
  },
};

export const routes: RouteDef[] = [
  {
    path: '/',
    title: '360 Brain & Spine | Neurosurgeons in Mumbai — Dr. Nitin Naikwade & Dr. Ashvini Mahamuni',
    description:
      '360 Brain & Spine, Mumbai — comprehensive neurosurgical & neurovascular centre by Dr. Nitin Naikwade (hybrid neurosurgeon) and Dr. Ashvini Mahamuni (Naikwade). Stroke, aneurysm, brain tumour, spine, epilepsy and pediatric neurosurgery. Video consultation across India.',
    component: Home,
    priority: '1.0',
  },
  {
    path: '/doctors',
    title: 'Our Doctors | 360 Brain & Spine, Mumbai — Two Experts. One Team.',
    description:
      'Meet the husband-wife neurosurgical team in Mumbai: Dr. Nitin Naikwade, hybrid neurosurgeon & neuroendovascular specialist, and Dr. Ashvini Mahamuni (Naikwade), cerebrovascular, epilepsy & pediatric neurosurgeon.',
    component: Doctors,
    priority: '0.9',
  },
  {
    path: '/doctors/dr-nitin-naikwade',
    title: 'Dr. Nitin Naikwade | Hybrid Neurosurgeon — 360 Brain & Spine, Mumbai',
    description:
      'MBBS, MS, DNB, MCh Neurosurgery (LTMMC Sion, Mumbai), Fellowship in Neuroendovascular Intervention under Dr Nitin Dange. Dual-trained in open neurosurgery and endovascular intervention.',
    component: DoctorNitin,
    priority: '0.9',
  },
  {
    path: '/doctors/dr-ashvini-mahamuni',
    title: 'Dr. Ashvini Mahamuni (Naikwade) | Neurosurgeon — 360 Brain & Spine, Mumbai',
    description:
      'MBBS, MS, DNB, MCh Neurosurgery (LTMMC Sion, Mumbai). Dr. Ashvini Mahamuni (Naikwade) specialises in epilepsy surgery, cerebrovascular, pediatric and microvascular neurosurgery. Consultations by prior appointment.',
    component: DoctorAshvini,
    priority: '0.9',
  },
  {
    path: '/conditions',
    title: 'Brain & Spine Conditions & Specialty Centres | 360 Brain & Spine, Mumbai',
    description:
      'Six specialty centres at 360 Brain & Spine, Mumbai: stroke & neurovascular, brain tumour, spine, epilepsy surgery, paediatric neurosurgery and cerebrovascular surgery — symptoms, diagnosis and treatment.',
    component: Conditions,
    priority: '0.9',
  },
  ...conditions.map((c) => ({
    path: c.path,
    title: conditionMeta[c.slug].title,
    description: conditionMeta[c.slug].description,
    component: ConditionPage,
    priority: '0.9',
  })),
  {
    path: '/patient-education',
    title: 'Patient Education | Brain & Spine Articles — 360 Brain & Spine',
    description:
      'Patient-friendly articles on stroke golden hour, brain aneurysm coiling vs clipping, AVM treatment, hybrid neurosurgery and minimally invasive spine surgery.',
    component: PatientEducation,
    priority: '0.8',
  },
  ...articles.map((a) => ({
    path: `/patient-education/${a.slug}`,
    title: `${a.title} | 360 Brain & Spine`,
    description: a.description,
    component: ArticlePage,
    priority: '0.7',
  })),
  {
    path: '/videos',
    title: 'Latest Videos & Instagram Reels | 360 Brain & Spine',
    description:
      'Patient-education reels by Dr. Nitin Naikwade (@dr.nitin_hybridneurosurgeon): stenting in stroke, brain aneurysm coiling, brain tumour awareness in simple language.',
    component: Videos,
    priority: '0.8',
  },
  ...reels.map((r) => ({
    path: `/videos/${r.slug}`,
    title: `${r.title} | Video — 360 Brain & Spine`,
    description: r.description,
    component: VideoPage,
    priority: '0.7',
  })),
  {
    path: '/book-appointment',
    title: 'Book an Appointment | 360 Brain & Spine, Mumbai',
    description:
      'Book an in-person OPD appointment in Mumbai or a video consultation from anywhere in India. Daily 7–10 PM IST, by prior appointment, confirmed on WhatsApp.',
    component: BookAppointment,
    priority: '0.9',
  },
  {
    path: '/video-consultation',
    title: 'Online Video Consultation — Neurosurgeon, Pan-India | 360 Brain & Spine',
    description:
      'Neurosurgeon online consultation across India: second opinions on brain/spine scans and reports, daily 7–10 PM by prior appointment. Book a slot, share reports on WhatsApp, get a clear plan.',
    component: VideoConsultation,
    priority: '0.9',
  },
  {
    path: '/contact',
    title: 'Contact | 360 Brain & Spine, Mumbai',
    description:
      'Contact 360 Brain & Spine, Mumbai: call or WhatsApp +91 98230 12307, email nitinnaikwade100@gmail.com. In-person Mumbai by prior appointment; video consultation pan-India daily 7–10 PM.',
    component: Contact,
    priority: '0.8',
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy | 360 Brain & Spine, Mumbai',
    description:
      'How 360 Brain & Spine handles your personal and medical information: booking details, reports shared on WhatsApp, Razorpay payments, Google Analytics cookies, and your rights under India’s DPDP Act, 2023.',
    component: PrivacyPolicy,
    priority: '0.3',
  },
  {
    path: '/terms-and-conditions',
    title: 'Terms & Conditions | 360 Brain & Spine, Mumbai',
    description:
      'Terms for booking in-person and video consultations at 360 Brain & Spine, Mumbai: prior appointments daily 7–10 PM, telemedicine consent and limits, consultation fees, and emergency guidance — call 112.',
    component: TermsAndConditions,
    priority: '0.3',
  },
  {
    path: '/refund-cancellation-policy',
    title: 'Refund & Cancellation Policy | 360 Brain & Spine, Mumbai',
    description:
      'Rescheduling, cancellation and refund policy for 360 Brain & Spine consultations: one free reschedule up to 4 hours before your slot, full refund if the doctor cancels, refunds via Razorpay in 5–7 business days.',
    component: RefundCancellationPolicy,
    priority: '0.3',
  },
];

export const notFoundRoute: RouteDef = {
  path: '*',
  title: 'Page Not Found | 360 Brain & Spine',
  description: 'The page you are looking for may have moved.',
  component: NotFound,
  priority: '0.1',
};

export function metaForPath(pathname: string): RouteDef {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return routes.find((r) => r.path === normalized) ?? notFoundRoute;
}
const GuideKit = lazy(() => import('./pages/GuideKit'));
routes.splice(routes.findIndex((r) => r.path === '/contact'), 0, {
  path: '/guide-kit',
  title: 'Guide Kit — Free Patient Guides in Marathi | 360 Brain & Spine',
  description: 'Free patient guide kits in simple Marathi from 360 Brain & Spine, Mumbai. Search and open PDF guides, starting with the Pituitary Guide Kit.',
  component: GuideKit,
  priority: '0.8',
});
