export const SITE_URL = 'https://360brainandspine.com';

export const brand = {
  name: '360 Brain & Spine',
  tagline: 'Two Experts. One Team.',
  descriptor: 'Comprehensive Neurosurgical & Neurovascular Centre',
  logo: '/images/logo-360.png',
  logoAlt: '360 Brain & Spine logo',
  logoMark: '/images/logo-360-mark.png',
};

export const doctor = {
  name: 'Dr. Nitin Naikwade',
  title: 'Hybrid Neurosurgeon | Neuroendovascular Specialist',
  qualifications: 'MBBS, MS, DNB, MCh (Neurosurgery)',
  registration: 'MMC Reg. No. 2017040939',
  fellowship: 'Fellowship in Neuroendovascular Intervention (SNVI)',
  training:
    'MCh Neurosurgery, Lokmanya Tilak Municipal Medical College, Sion, Mumbai. Fellowship in Neuroendovascular Intervention (SNVI) under Dr Nitin Dange.',
  city: 'Mumbai',
  phoneDisplay: '+91 98230 12307',
  phoneHref: 'tel:+919823012307',
  whatsapp: 'https://wa.me/919823012307',
  email: 'nitinnaikwade100@gmail.com',
  instagram: 'https://instagram.com/dr.nitin_hybridneurosurgeon',
  instagramHandle: '@dr.nitin_hybridneurosurgeon',
  linkedin: 'https://www.linkedin.com/in/drnitinnaikwade',
  linkedinArticles: 'https://www.linkedin.com/in/drnitinnaikwade/recent-activity/articles/',
  facebook: 'https://facebook.com/nitin.naikwade',
  x: 'https://x.com/NaikwadeNitin',
  photo: '/images/dr-nitin-scrubs.jpg',
  photoAlt: 'Dr. Nitin Naikwade, hybrid neurosurgeon and neuroendovascular specialist in Mumbai',
};

export const EMERGENCY_TEXT =
  'If you have sudden facial weakness, arm or leg weakness, difficulty speaking, sudden loss of vision, seizures, loss of consciousness or a sudden severe headache, seek immediate emergency medical attention. Call 112. Do not wait for an online consultation.';

export const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Our Doctors', path: '/doctors' },
  { label: 'Conditions', path: '/conditions' },
  { label: 'Video Consultation', path: '/video-consultation' },
  { label: 'Videos', path: '/videos' },
  { label: 'Patient Education', path: '/patient-education' },
  { label: 'Contact', path: '/contact' },
];

export type DoctorId = 'nitin' | 'ashvini';
/** Hospital / OPD details (owner-given 31 Dec 2026). Single source of truth. */
export const clinic = {
  hospital: 'Life Care Hospital',
  addressLines: [
    'Life Care Hospital',
    'B 102/9, Priyadarshini Co-Operative Housing Society,',
    'Sion Bandra Link Road, Dharavi,',
    'Mumbai – 400017',
  ],
  addressOneLine:
    'Life Care Hospital, B 102/9, Priyadarshini Co-Operative Housing Society, Sion Bandra Link Road, Dharavi, Mumbai – 400017',
  mapsLink: 'https://share.google/V4HexLWz0x8guFAGU',
  sundayNote: 'Sunday: by appointment only',
  videoNote: 'Video consultation: daily 7:00 PM – 10:00 PM, by prior appointment',
};

export const opdTimings: Record<DoctorId, string> = {
  nitin: 'Monday–Saturday, 7:00 PM – 10:00 PM',
  ashvini: 'Monday–Saturday, 4:00 PM – 8:00 PM',
};

export type ConsultationType = 'video' | 'in-person';

/**
 * Owner-set consultation fees in INR (25 Dec 2026).
 * This is the single source of truth for every fee shown on the website.
 * The Netlify payment functions keep a matching server-side copy because
 * amounts must never be trusted from the browser.
 */
export const consultationFees: Record<DoctorId, Record<ConsultationType, number>> = {
  nitin: { video: 1500, 'in-person': 2500 },
  ashvini: { video: 1000, 'in-person': 2000 },
};

export const formatFee = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

export const consultationFee = (doctorId: DoctorId, type: ConsultationType) =>
  consultationFees[doctorId][type];

export interface DoctorProfile {
  id: DoctorId;
  name: string;
  shortName: string;
  title: string;
  qualifications: string;
  photo: string;
  photoSmall: string;
  photoAlt: string;
  path: string;
  specialties: string[];
  fees: Record<ConsultationType, number>;
  opd: string;
  schemaId: string;
}

export const doctors: DoctorProfile[] = [
  {
    id: 'nitin',
    name: 'Dr. Nitin Naikwade',
    shortName: 'Dr. Nitin Naikwade',
    title: 'Hybrid Neurosurgeon | Neuroendovascular Specialist',
    qualifications: 'MBBS, MS, DNB, MCh (Neurosurgery) · Fellowship in Neuroendovascular Intervention (SNVI)',
    photo: '/images/dr-nitin-scrubs.jpg',
    photoSmall: '/images/dr-nitin-scrubs-640.jpg',
    photoAlt: 'Dr. Nitin Naikwade, hybrid neurosurgeon and neuroendovascular specialist in Mumbai',
    path: '/doctors/dr-nitin-naikwade',
    specialties: ['Stroke & thrombectomy', 'Brain aneurysm', 'Neuroendovascular surgery', 'Brain haemorrhage', 'Complex spine'],
    fees: consultationFees.nitin,
    opd: opdTimings.nitin,
    schemaId: `${SITE_URL}/#physician`,
  },
  {
    id: 'ashvini',
    name: 'Dr. Ashvini Mahamuni (Naikwade)',
    shortName: 'Dr. Ashvini Mahamuni',
    title: 'Neurosurgeon | Cerebrovascular, Epilepsy & Pediatric Neurosurgery',
    qualifications: 'MBBS, MS, DNB (General Surgery), MCh (Neurosurgery) · MMC Reg. No. 2017020217',
    photo: '/images/dr-ashvini.jpg',
    photoSmall: '/images/dr-ashvini-640.jpg',
    photoAlt: 'Dr. Ashvini Mahamuni (Naikwade), neurosurgeon specialising in cerebrovascular, epilepsy and pediatric neurosurgery in Mumbai',
    path: '/doctors/dr-ashvini-mahamuni',
    specialties: ['Cerebrovascular surgery', 'Epilepsy surgery', 'Pediatric neurosurgery', 'Microvascular neurosurgery'],
    fees: consultationFees.ashvini,
    opd: opdTimings.ashvini,
    schemaId: `${SITE_URL}/#physician-ashvini`,
  },
];

export const doctorById = (id: DoctorId): DoctorProfile => doctors.find((d) => d.id === id) ?? doctors[0];

/** Which doctor(s) lead care for each condition page. */
export const conditionDoctors: Record<string, DoctorId[]> = {
  'stroke-treatment': ['nitin'],
  'brain-aneurysm': ['nitin', 'ashvini'],
  'brain-haemorrhage': ['nitin', 'ashvini'],
  'neuroendovascular-surgery': ['nitin'],
  'mechanical-thrombectomy': ['nitin'],
  'spine-disorders': ['nitin'],
  'epilepsy-surgery': ['ashvini'],
  'pediatric-neurosurgery': ['ashvini'],
  'brain-tumour': ['nitin', 'ashvini'],
};

export interface ConditionSummary {
  slug: string;
  path: string;
  title: string;
  short: string;
  image: string;
  imageAlt: string;
}

export const conditionsHubImage = {
  src: '/images/conditions/brain-spine-hub.jpg',
  alt: 'Medical illustration of the human brain and spinal cord with glowing cerebral blood vessels',
};

export const conditions: ConditionSummary[] = [
  {
    slug: 'stroke-treatment',
    path: '/stroke-treatment',
    title: 'Stroke Treatment',
    short:
      'Emergency treatment for brain stroke, including clot-busting medicine and mechanical thrombectomy to restore blood flow.',
    image: '/images/conditions/stroke-treatment.jpg',
    imageAlt: 'Medical illustration of a brain stroke, showing a blood clot blocking a cerebral artery',
  },
  {
    slug: 'brain-aneurysm',
    path: '/brain-aneurysm',
    title: 'Brain Aneurysm',
    short:
      'Diagnosis and treatment of brain aneurysms with endovascular coiling or microsurgical clipping, chosen for your anatomy.',
    image: '/images/conditions/brain-aneurysm.jpg',
    imageAlt: 'Medical illustration of a brain aneurysm, a balloon-like bulge in a cerebral artery wall',
  },
  {
    slug: 'brain-haemorrhage',
    path: '/brain-haemorrhage',
    title: 'Brain Haemorrhage',
    short:
      'Care for bleeding inside the brain — finding the cause, controlling the bleed and planning surgery or endovascular treatment.',
    image: '/images/conditions/brain-haemorrhage.jpg',
    imageAlt: 'Medical illustration of bleeding inside brain tissue in brain haemorrhage',
  },
  {
    slug: 'neuroendovascular-surgery',
    path: '/neuroendovascular-surgery',
    title: 'Neuroendovascular Surgery',
    short:
      'Minimally invasive treatment of brain blood vessels from inside, through a tiny catheter — angiography, coiling, stenting and embolization.',
    image: '/images/conditions/neuroendovascular-surgery.jpg',
    imageAlt: 'Medical illustration of a catheter navigating brain blood vessels during neuroendovascular surgery',
  },
  {
    slug: 'mechanical-thrombectomy',
    path: '/mechanical-thrombectomy',
    title: 'Mechanical Thrombectomy',
    short:
      'Catheter-based removal of a large brain clot causing stroke, restoring blood flow when medicines alone are not enough.',
    image: '/images/conditions/mechanical-thrombectomy.jpg',
    imageAlt: 'Medical illustration of mechanical thrombectomy removing a blood clot from a brain artery',
  },
  {
    slug: 'spine-disorders',
    path: '/spine-disorders',
    title: 'Spine Disorders',
    short:
      'Slip disc, sciatica, spinal stenosis and other spine conditions — conservative care first, minimally invasive surgery when needed.',
    image: '/images/conditions/spine-disorders.jpg',
    imageAlt: 'Medical illustration of lumbar spine vertebrae with a slipped disc pressing on a nerve',
  },
  {
    slug: 'epilepsy-surgery',
    path: '/epilepsy-surgery',
    title: 'Epilepsy Surgery',
    short:
      'Evaluation and surgical treatment for epilepsy that does not respond to medicines — resective surgery, VNS and careful pre-surgical workup.',
    image: '/images/conditions/epilepsy-surgery.jpg',
    imageAlt: 'Medical illustration of a brain with highlighted temporal lobe electrical activity in epilepsy',
  },
  {
    slug: 'pediatric-neurosurgery',
    path: '/pediatric-neurosurgery',
    title: 'Pediatric Neurosurgery',
    short:
      'Brain and spine surgery for children — hydrocephalus, brain tumours, congenital conditions and head injury, with family-centred care.',
    image: '/images/conditions/pediatric-neurosurgery.jpg',
    imageAlt: 'Medical illustration of a child brain and spinal cord with glowing neural pathways',
  },
  {
    slug: 'brain-tumour',
    path: '/brain-tumour',
    title: 'Brain Tumour',
    short:
      'Evaluation and surgical treatment of brain tumours — MRI review, second opinions and a clear plan for surgery, observation or further treatment.',
    image: '/images/conditions/brain-tumour.jpg',
    imageAlt: 'Medical illustration of a brain tumour highlighted within brain tissue with glowing cerebral blood vessels',
  },
];

export interface Centre {
  number: string;
  title: string;
  desc: string;
  path: string;
  image: string;
  imageAlt: string;
  doctorIds: DoctorId[];
  links: { label: string; path: string }[];
}

/** Six specialty centres of 360 Brain & Spine. */
export const centres: Centre[] = [
  {
    number: '01',
    title: 'Stroke & Neurovascular Centre',
    desc: 'Ischaemic stroke, mechanical thrombectomy, brain aneurysm and AVM, cerebral angiography, carotid and intracranial stenting.',
    path: '/stroke-treatment',
    image: '/images/conditions/stroke-treatment.jpg',
    imageAlt: 'Medical illustration of a brain stroke, showing a blood clot blocking a cerebral artery',
    doctorIds: ['nitin'],
    links: [
      { label: 'Stroke treatment', path: '/stroke-treatment' },
      { label: 'Mechanical thrombectomy', path: '/mechanical-thrombectomy' },
      { label: 'Neuroendovascular surgery', path: '/neuroendovascular-surgery' },
    ],
  },
  {
    number: '02',
    title: 'Brain Tumour Centre',
    desc: 'Brain tumour evaluation, MRI/CT review, surgical treatment planning, second opinions and post-operative follow-up.',
    path: '/brain-tumour',
    image: '/images/conditions/brain-tumour.jpg',
    imageAlt: 'Medical illustration of a brain tumour highlighted within brain tissue with glowing cerebral blood vessels',
    doctorIds: ['nitin', 'ashvini'],
    links: [
      { label: 'Brain tumour care', path: '/brain-tumour' },
      { label: 'Second opinion by video', path: '/video-consultation' },
    ],
  },
  {
    number: '03',
    title: 'Spine Centre',
    desc: 'Slip disc and sciatica, cervical and lumbar spine disorders, spinal canal stenosis, spinal tumours and minimally invasive spine surgery assessment.',
    path: '/spine-disorders',
    image: '/images/conditions/spine-disorders.jpg',
    imageAlt: 'Medical illustration of lumbar spine vertebrae with a slipped disc pressing on a nerve',
    doctorIds: ['nitin'],
    links: [{ label: 'Spine disorders', path: '/spine-disorders' }],
  },
  {
    number: '04',
    title: 'Epilepsy & Epilepsy Surgery Centre',
    desc: 'Seizure evaluation, drug-resistant epilepsy assessment, MRI and EEG review, and epilepsy surgery evaluation.',
    path: '/epilepsy-surgery',
    image: '/images/conditions/epilepsy-surgery.jpg',
    imageAlt: 'Medical illustration of a brain with highlighted temporal lobe electrical activity in epilepsy',
    doctorIds: ['ashvini'],
    links: [{ label: 'Epilepsy surgery', path: '/epilepsy-surgery' }],
  },
  {
    number: '05',
    title: 'Paediatric Neurosurgery Centre',
    desc: 'Hydrocephalus, congenital brain and spine conditions, paediatric brain tumours, craniosynostosis and paediatric second opinions.',
    path: '/pediatric-neurosurgery',
    image: '/images/conditions/pediatric-neurosurgery.jpg',
    imageAlt: 'Medical illustration of a child brain and spinal cord with glowing neural pathways',
    doctorIds: ['ashvini'],
    links: [{ label: 'Pediatric neurosurgery', path: '/pediatric-neurosurgery' }],
  },
  {
    number: '06',
    title: 'Cerebrovascular Surgery Centre',
    desc: 'Brain aneurysm and vascular malformation evaluation, brain haemorrhage care, and joint surgical–endovascular treatment planning.',
    path: '/brain-aneurysm',
    image: '/images/conditions/brain-aneurysm.jpg',
    imageAlt: 'Medical illustration of a brain aneurysm, a balloon-like bulge in a cerebral artery wall',
    doctorIds: ['nitin', 'ashvini'],
    links: [
      { label: 'Brain aneurysm', path: '/brain-aneurysm' },
      { label: 'Brain haemorrhage', path: '/brain-haemorrhage' },
    ],
  },
];

export const treatments = [
  {
    title: 'Mechanical Thrombectomy',
    desc: 'Removing a large clot from a brain artery with a catheter device to restore blood flow in acute stroke.',
    path: '/mechanical-thrombectomy',
  },
  {
    title: 'Endovascular Aneurysm Treatment',
    desc: 'Sealing a brain aneurysm from inside the blood vessel with coils or flow-diverting stents, without opening the skull.',
    path: '/brain-aneurysm',
  },
  {
    title: 'Cerebral Angiography',
    desc: 'Detailed imaging of brain blood vessels to diagnose aneurysms, AVMs, narrowing and other vascular problems precisely.',
    path: '/neuroendovascular-surgery',
  },
  {
    title: 'Brain Vascular Interventions',
    desc: 'Embolization of AVMs and tumours, brain angioplasty and stenting for narrowed arteries, and treatment of dural fistulas.',
    path: '/neuroendovascular-surgery',
  },
  {
    title: 'Microsurgical Neurosurgery',
    desc: 'Open brain surgery under the microscope for tumours, haemorrhage, aneurysm clipping and complex conditions.',
    path: '/brain-tumour',
  },
  {
    title: 'Advanced Spine Procedures',
    desc: 'Minimally invasive and microsurgical spine surgery for slip disc, stenosis and instability, with faster recovery.',
    path: '/spine-disorders',
  },
];

export interface Reel {
  code: string;
  slug: string;
  title: string;
  topic: string;
  description: string;
  relatedPath: string;
  relatedLabel: string;
}

export const reels: Reel[] = [
  {
    code: 'DgdJkE6BBJA',
    slug: 'stenting-in-stroke',
    title: 'Stenting in Stroke — How a Half-Inch Stent Stops a Stroke',
    topic: 'Stroke & Brain Stenting',
    description:
      'When a brain artery narrows by 70–80%, blood flow to the brain falls and stroke risk rises sharply. In this video, Dr. Nitin Naikwade explains in simple Marathi how a tiny half-inch stent placed inside the artery keeps it open and helps prevent stroke.',
    relatedPath: '/stroke-treatment',
    relatedLabel: 'Stroke treatment in Mumbai',
  },
  {
    code: 'DgfgUe6oIOK',
    slug: 'brain-aneurysm-without-opening-skull',
    title: 'Brain Aneurysm Closed Without Opening the Skull',
    topic: 'Brain Aneurysm & Coiling',
    description:
      'Can a brain aneurysm — a balloon-like bulge in a brain artery — be closed without opening the skull? Yes. Dr. Nitin Naikwade explains endovascular coiling, where soft platinum coils are placed inside the aneurysm through a catheter, sealing it from within.',
    relatedPath: '/brain-aneurysm',
    relatedLabel: 'Brain aneurysm treatment',
  },
  {
    code: 'DhQ27i7Ra6S',
    slug: 'headache-brain-tumor-age-42',
    title: 'Age 42: The Headache That Hid a Brain Tumor',
    topic: 'Brain Tumour Awareness',
    description:
      'A 42-year-old with persistent headache assumed it was migraine — imaging revealed a brain tumour. Dr. Nitin Naikwade explains which headache warning signs should never be ignored and when a brain scan becomes essential.',
    relatedPath: '/brain-tumour',
    relatedLabel: 'Brain tumour care in Mumbai',
  },
];

export const expertiseAreas = [
  'Brain and spine surgery',
  'Neuroendovascular interventions',
  'Stroke management & mechanical thrombectomy',
  'Brain aneurysm diagnosis and treatment',
  'Intracranial haemorrhage',
  'Cerebrovascular disorders (AVM, fistula, stenosis)',
  'Minimally invasive & endovascular neurosurgery',
  'Complex spine disorders',
];

export const DISCLAIMER =
  'The information on this website is for patient education only and is not a substitute for professional medical advice, diagnosis or treatment. Every patient is different; treatment decisions are made only after a detailed clinical evaluation. In a medical emergency, call 112 or go to the nearest hospital immediately.';
