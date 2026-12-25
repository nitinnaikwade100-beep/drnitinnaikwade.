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
const NotFound = lazy(() => import('./pages/NotFound'));

const conditionMeta: Record<string, { title: string; description: string }> = {
  'stroke-treatment': {
    title: 'Stroke Treatment in Mumbai | Thrombolysis & Thrombectomy — Dr. Nitin Naikwade',
    description:
      'Emergency stroke treatment in Mumbai by hybrid neurosurgeon Dr. Nitin Naikwade: clot-busting medicine, mechanical thrombectomy and brain stenting. Know the BE-FAST warning signs and golden hour.',
  },
  'brain-aneurysm': {
    title: 'Brain Aneurysm Treatment in Mumbai | Coiling & Clipping — Dr. Nitin Naikwade',
    description:
      'Brain aneurysm diagnosis and treatment in Mumbai: endovascular coiling, flow-diverting stents and microsurgical clipping by a dual-trained hybrid neurosurgeon. Second opinions across India.',
  },
  'brain-haemorrhage': {
    title: 'Brain Haemorrhage Treatment in Mumbai — Dr. Nitin Naikwade, Neurosurgeon',
    description:
      'Brain haemorrhage (intracerebral bleed) care in Mumbai: ICU management, surgical clot removal and endovascular treatment of aneurysm/AVM causes by Dr. Nitin Naikwade.',
  },
  'neuroendovascular-surgery': {
    title: 'Neuroendovascular Surgery in Mumbai | Cerebral Angiography, Coiling, Embolization',
    description:
      'Minimally invasive neuroendovascular surgery in Mumbai by SNVI fellow Dr. Nitin Naikwade: cerebral angiography, aneurysm coiling, AVM embolization, brain angioplasty and stenting.',
  },
  'mechanical-thrombectomy': {
    title: 'Mechanical Thrombectomy in Mumbai | Emergency Stroke Clot Removal',
    description:
      'Mechanical thrombectomy for acute stroke in Mumbai: catheter-based removal of large brain clots within 6–24 hours in selected patients. Time windows, risks and what families must do.',
  },
  'spine-disorders': {
    title: 'Spine Disorders & Spine Surgery Consultation in Mumbai — Dr. Nitin Naikwade',
    description:
      'Slip disc, sciatica, spinal stenosis and complex spine disorders: conservative care first, minimally invasive spine surgery when needed. Spine MRI second opinions by video consultation.',
  },
  'epilepsy-surgery': {
    title: 'Epilepsy Surgery in Mumbai | Drug-Resistant Epilepsy — Dr. Ashvini Mahamuni (Naikwade)',
    description:
      'Epilepsy surgery evaluation in Mumbai by neurosurgeon Dr. Ashvini Mahamuni (Naikwade): resective surgery, lesionectomy, VNS for seizures not controlled by medicines. Video consultation across India.',
  },
  'pediatric-neurosurgery': {
    title: 'Pediatric Neurosurgery in Mumbai | Child Brain & Spine Surgery — Dr. Ashvini Mahamuni (Naikwade)',
    description:
      'Pediatric neurosurgery in Mumbai by Dr. Ashvini Mahamuni (Naikwade): hydrocephalus, brain tumours, congenital conditions, pediatric epilepsy and head injury care for infants and children.',
  },
};

export const routes: RouteDef[] = [
  {
    path: '/',
    title: 'Dr. Nitin Naikwade | Neurosurgeon in Mumbai — Brain, Spine & Neuroendovascular Care',
    description:
      'Dr. Nitin Naikwade, hybrid neurosurgeon & neuroendovascular specialist in Mumbai. Stroke thrombectomy, brain aneurysm treatment, brain haemorrhage and spine surgery. Video consultation across India, daily 7–10 PM.',
    component: Home,
    priority: '1.0',
  },
  {
    path: '/doctors',
    title: 'Our Doctors | Neurosurgeons in Mumbai — Dr. Nitin Naikwade & Dr. Ashvini Mahamuni (Naikwade)',
    description:
      'Meet the husband-wife neurosurgical team in Mumbai: Dr. Nitin Naikwade, hybrid neurosurgeon & neuroendovascular specialist, and Dr. Ashvini Mahamuni (Naikwade), epilepsy, cerebrovascular & pediatric neurosurgeon.',
    component: Doctors,
    priority: '0.9',
  },
  {
    path: '/doctors/dr-nitin-naikwade',
    title: 'Dr. Nitin Naikwade | Hybrid Neurosurgeon, Mumbai',
    description:
      'MBBS, MS, DNB, MCh Neurosurgery (LTMMC Sion, Mumbai), Fellowship in Neuroendovascular Intervention under Dr Nitin Dange. Dual-trained in open neurosurgery and endovascular intervention.',
    component: DoctorNitin,
    priority: '0.9',
  },
  {
    path: '/doctors/dr-ashvini-mahamuni',
    title: 'Dr. Ashvini Mahamuni (Naikwade) | Neurosurgeon — Epilepsy, Cerebrovascular & Pediatric Neurosurgery, Mumbai',
    description:
      'MBBS, MS, DNB, MCh Neurosurgery (LTMMC Sion, Mumbai). Dr. Ashvini Mahamuni (Naikwade) specialises in epilepsy surgery, cerebrovascular, pediatric and microvascular neurosurgery. Consultations by prior appointment.',
    component: DoctorAshvini,
    priority: '0.9',
  },
  {
    path: '/conditions',
    title: 'Brain & Spine Conditions Treated | Neurosurgeon in Mumbai',
    description:
      'Stroke, brain aneurysm, brain haemorrhage, AVM, cerebrovascular disorders, brain tumours and spine disorders — symptoms, diagnosis and treatment by Dr. Nitin Naikwade, Mumbai.',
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
    title: 'Patient Education | Brain & Spine Articles — Dr. Nitin Naikwade',
    description:
      'Patient-friendly articles on stroke golden hour, brain aneurysm coiling vs clipping, AVM treatment, hybrid neurosurgery and minimally invasive spine surgery.',
    component: PatientEducation,
    priority: '0.8',
  },
  ...articles.map((a) => ({
    path: `/patient-education/${a.slug}`,
    title: `${a.title} | Dr. Nitin Naikwade`,
    description: a.description,
    component: ArticlePage,
    priority: '0.7',
  })),
  {
    path: '/videos',
    title: 'Latest Videos & Instagram Reels | Dr. Nitin Naikwade',
    description:
      'Patient-education reels by Dr. Nitin Naikwade (@dr.nitin_hybridneurosurgeon): stenting in stroke, brain aneurysm coiling, brain tumour awareness in simple language.',
    component: Videos,
    priority: '0.8',
  },
  ...reels.map((r) => ({
    path: `/videos/${r.slug}`,
    title: `${r.title} | Video — Dr. Nitin Naikwade`,
    description: r.description,
    component: VideoPage,
    priority: '0.7',
  })),
  {
    path: '/book-appointment',
    title: 'Book an Appointment | Neurosurgeon in Mumbai — Dr. Nitin Naikwade',
    description:
      'Book an in-person OPD appointment in Mumbai or a video consultation from anywhere in India. Daily 7–10 PM IST, by prior appointment, confirmed on WhatsApp.',
    component: BookAppointment,
    priority: '0.9',
  },
  {
    path: '/video-consultation',
    title: 'Online Video Consultation — Neurosurgeon, Pan-India | Dr. Nitin Naikwade',
    description:
      'Neurosurgeon online consultation across India: second opinions on brain/spine scans and reports, daily 7–10 PM by prior appointment. Book a slot, share reports on WhatsApp, get a clear plan.',
    component: VideoConsultation,
    priority: '0.9',
  },
  {
    path: '/contact',
    title: 'Contact Dr. Nitin Naikwade | Neurosurgeon in Mumbai',
    description:
      'Contact Dr. Nitin Naikwade: call or WhatsApp +91 98230 12307, email nitinnaikwade100@gmail.com. In-person Mumbai by prior appointment; video consultation pan-India daily 7–10 PM.',
    component: Contact,
    priority: '0.8',
  },
];

export const notFoundRoute: RouteDef = {
  path: '*',
  title: 'Page Not Found | Dr. Nitin Naikwade',
  description: 'The page you are looking for may have moved.',
  component: NotFound,
  priority: '0.1',
};

export function metaForPath(pathname: string): RouteDef {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return routes.find((r) => r.path === normalized) ?? notFoundRoute;
}
