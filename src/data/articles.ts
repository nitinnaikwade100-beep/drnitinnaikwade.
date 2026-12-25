export interface Article {
  slug: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  readingTime: string;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  related: { label: string; path: string }[];
}

export const articles: Article[] = [
  {
    slug: 'golden-hour-stroke-treatment',
    title: 'The Golden Hour in Stroke Treatment: Why Every Minute Counts',
    description:
      'In stroke, time is brain. Learn how clot-busting medicine and mechanical thrombectomy work, their time windows, and what families should do in the first minutes.',
    image: '/images/services/neuroendovascular.jpg',
    imageAlt: 'Neuroendovascular treatment for acute stroke',
    readingTime: '4 min read',
    sections: [
      {
        heading: 'Time is brain',
        paragraphs: [
          'When a stroke occurs, the phrase "time is brain" is not just a saying — it is the literal truth. An ischaemic stroke happens when a clot blocks a brain artery, cutting off oxygen to the tissue beyond it. Brain cells begin to die within minutes, and roughly 1.9 million neurons are lost every minute a large artery remains blocked.',
          'The first 60 minutes — the golden hour — is when the maximum amount of brain can be saved. That does not mean treatment stops after an hour; modern stroke care has wider windows. But every delay reduces the chance of full recovery.',
        ],
      },
      {
        heading: 'Two ways to reopen a blocked artery',
        paragraphs: [
          'Clot-busting medicine (IV thrombolysis, such as tenecteplase or alteplase) dissolves the clot chemically. It is standard treatment within 4.5 hours of symptom onset, and in carefully selected patients with salvageable brain tissue on advanced imaging, windows can extend further.',
          'Mechanical thrombectomy physically removes the clot. A micro-catheter is threaded from the groin or wrist into the brain artery, and a stent retriever or suction device extracts the clot, restoring blood flow immediately. It is usually performed within 6 hours, and up to 24 hours in selected patients.',
        ],
        bullets: [
          'Thrombolysis: best within 4.5 hours; selected patients later with imaging guidance',
          'Thrombectomy: for large vessel blockages; usually within 6 hours, up to 24 hours if tissue is salvageable',
          'Many patients receive both — medicine first, then thrombectomy without waiting',
        ],
      },
      {
        heading: 'Recognise BE-FAST',
        paragraphs: [
          'Balance loss, Eyes (sudden vision change), Face drooping, Arm weakness, Speech difficulty — and Time to call emergency services. Note the exact time symptoms began; treatment decisions depend on it.',
        ],
      },
      {
        heading: 'The hybrid advantage in stroke care',
        paragraphs: [
          'Acute stroke sometimes needs more than clot removal — for example, surgery to relieve dangerous brain swelling after a large stroke. A hybrid neurosurgeon trained in both endovascular and open surgery can plan and perform the full range of treatment without transferring care between specialists at a critical moment.',
        ],
      },
    ],
    related: [
      { label: 'Stroke treatment in Mumbai', path: '/stroke-treatment' },
      { label: 'Mechanical thrombectomy', path: '/mechanical-thrombectomy' },
      { label: 'Watch: Stenting in Stroke', path: '/videos/stenting-in-stroke' },
    ],
  },
  {
    slug: 'brain-avm-embolization-microsurgery',
    title: 'Brain AVM Treatment: How Embolization and Microsurgery Work Together',
    description:
      'A brain AVM is an abnormal tangle of blood vessels. Learn how staged embolization followed by microsurgery makes treatment safer, and why hybrid training matters.',
    image: '/images/services/advanced-brain-spine.jpg',
    imageAlt: 'Advanced brain and spine surgical care',
    readingTime: '4 min read',
    sections: [
      {
        heading: 'What is a brain AVM?',
        paragraphs: [
          'An arteriovenous malformation (AVM) is an abnormal tangle of blood vessels where arteries connect directly to veins, bypassing the normal capillary network. Blood rushes through at high pressure, creating a risk of rupture and bleeding in the brain. AVMs may present with haemorrhage, seizures, headaches, or be found incidentally on a scan.',
        ],
      },
      {
        heading: 'A staged, combined strategy',
        paragraphs: [
          'Treating an AVM is rarely one-size-fits-all. A common strategy combines two techniques in stages, each making the other safer:',
        ],
        bullets: [
          'Step 1 — Embolization: through a catheter, a liquid embolic agent is injected into the AVM to block abnormal flow and shrink the malformation.',
          'Step 2 — Microsurgical resection: with blood supply reduced, the remaining AVM is separated from healthy brain under the microscope and removed completely.',
          'Radiosurgery is an option for some small, deep AVMs; observation suits others. The plan depends on size, location and bleeding risk.',
        ],
      },
      {
        heading: 'Why one doctor for both stages helps',
        paragraphs: [
          'When the same hybrid neurosurgeon performs both the embolization and the surgery, the embolization is tailored exactly to what the surgery needs — which feeders to close, which to preserve. There is no handover gap between the interventionalist and the surgeon, because they are the same person.',
        ],
      },
      {
        heading: 'When to seek evaluation',
        paragraphs: [
          'If an AVM was found on your scan, or you have had a brain haemorrhage or seizure, a detailed angiographic assessment helps estimate bleeding risk and the safest treatment sequence. A second opinion with your imaging is available by video consultation.',
        ],
      },
    ],
    related: [
      { label: 'Neuroendovascular surgery', path: '/neuroendovascular-surgery' },
      { label: 'Brain haemorrhage care', path: '/brain-haemorrhage' },
      { label: 'Book a video consultation', path: '/video-consultation' },
    ],
  },
  {
    slug: 'brain-aneurysm-coiling-vs-clipping',
    title: 'Brain Aneurysm Treatment: Coiling vs. Clipping Explained',
    description:
      'Endovascular coiling seals an aneurysm from inside the vessel; microsurgical clipping closes it from outside. Understand the pros, cons and how the choice is made.',
    image: '/images/services/neuroendovascular.jpg',
    imageAlt: 'Endovascular coiling for brain aneurysm',
    readingTime: '4 min read',
    sections: [
      {
        heading: 'The goal: secure the weak spot',
        paragraphs: [
          'A brain aneurysm is a weak, bulging spot on a brain artery wall — often compared to a balloon that might pop. Whether it is found before rupture or during an emergency bleed, the goal is the same: exclude the aneurysm from circulation so it cannot bleed (again). There are two established ways to do this.',
        ],
      },
      {
        heading: 'Option 1: Endovascular coiling (from inside)',
        paragraphs: [
          'A micro-catheter is guided from the groin or wrist into the aneurysm, and soft platinum coils are packed inside it. Blood clots around the coils, sealing the aneurysm from within — without opening the skull. Flow-diverting stents are another endovascular option for wide-necked aneurysms.',
        ],
        bullets: [
          'Advantages: no skull incision, usually shorter recovery and hospital stay',
          'Limitations: some shapes cannot hold coils securely; a small chance of needing a later touch-up procedure',
        ],
      },
      {
        heading: 'Option 2: Microsurgical clipping (from outside)',
        paragraphs: [
          'Through a small window in the skull, the surgeon places a tiny titanium clip across the neck of the aneurysm, permanently pinching it off from the parent artery.',
        ],
        bullets: [
          'Advantages: highly durable; once clipped, the aneurysm is usually excluded for life',
          'Limitations: requires opening the skull, with longer recovery than coiling',
        ],
      },
      {
        heading: 'How the choice is made',
        paragraphs: [
          'Size, shape, location, whether it has ruptured, and your overall health decide the safest option. A hybrid neurosurgeon trained in both techniques has no bias toward one — the recommendation follows your anatomy. Some small, low-risk aneurysms are best observed with surveillance imaging instead of immediate treatment.',
        ],
      },
    ],
    related: [
      { label: 'Brain aneurysm treatment in Mumbai', path: '/brain-aneurysm' },
      { label: 'Watch: Aneurysm closed without opening the skull', path: '/videos/brain-aneurysm-without-opening-skull' },
      { label: 'Neuroendovascular surgery', path: '/neuroendovascular-surgery' },
    ],
  },
  {
    slug: 'what-is-a-hybrid-neurosurgeon',
    title: 'What is a Hybrid Neurosurgeon? The Future of Brain Surgery',
    description:
      'A hybrid neurosurgeon is dual-trained in open microsurgery and endovascular intervention. Learn why that combination leads to unbiased, safer treatment decisions.',
    image: '/images/dr-nitin-whitecoat.jpg',
    imageAlt: 'Dr. Nitin Naikwade, hybrid neurosurgeon in Mumbai',
    readingTime: '3 min read',
    sections: [
      {
        heading: 'Two toolkits, one specialist',
        paragraphs: [
          'Historically, brain blood-vessel diseases were split between two camps: neurosurgeons who operate through the skull, and interventionalists who treat vessels from inside with catheters. A hybrid neurosurgeon completes rigorous training in both — MCh Neurosurgery plus a fellowship in neuroendovascular intervention — and assesses each problem from the inside out and the outside in.',
        ],
      },
      {
        heading: 'Why this matters for your care',
        paragraphs: [],
        bullets: [
          'Unbiased plans: a surgeon who only clips will tend to recommend clipping; one who only coils will tend to recommend coiling. A hybrid specialist recommends what your anatomy needs.',
          'Seamless staged care: complex aneurysms and AVMs often need embolization first, then surgery. One doctor performing both ensures continuity.',
          'Safety net: if an endovascular procedure ever needs emergency surgical backup, a hybrid neurosurgeon can pivot immediately without waiting for another specialist.',
        ],
      },
      {
        heading: 'Dr. Naikwade’s training',
        paragraphs: [
          'Dr. Nitin Naikwade holds MBBS, MS, DNB and MCh (Neurosurgery) from Lokmanya Tilak Municipal Medical College, Sion, Mumbai, followed by a Fellowship in Neuroendovascular Intervention (SNVI) under Dr Nitin Dange. His practice in Mumbai spans stroke thrombectomy, aneurysm coiling and clipping, brain haemorrhage, cerebrovascular disorders and complex spine surgery — with video consultations for patients across India.',
        ],
      },
    ],
    related: [
      { label: 'About Dr. Nitin Naikwade', path: '/doctors/dr-nitin-naikwade' },
      { label: 'Neuroendovascular surgery', path: '/neuroendovascular-surgery' },
      { label: 'Conditions treated', path: '/conditions' },
    ],
  },
  {
    slug: 'minimally-invasive-spine-surgery',
    title: 'Minimally Invasive Spine Surgery: What to Expect and How It Helps',
    description:
      'Minimally invasive spine surgery uses small incisions and tubular retractors to decompress nerves with less muscle damage and faster recovery. Here is what to expect.',
    image: '/images/services/specialized-offerings.jpg',
    imageAlt: 'Minimally invasive spine surgery',
    readingTime: '4 min read',
    sections: [
      {
        heading: 'Why patients fear spine surgery',
        paragraphs: [
          'Chronic back or neck pain steals quality of life — walking, working, playing with your children. Many patients avoid surgery fearing large incisions and months of painful recovery. Traditional open surgery did require long incisions and heavy muscle retraction, which caused much of the post-operative pain.',
        ],
      },
      {
        heading: 'How minimally invasive surgery differs',
        paragraphs: [
          'Using tubular retractors and high-definition endoscopes or the operating microscope, the spine is reached through a small incision, working between muscle fibres rather than cutting them. Herniated disc material can be removed, pinched nerves freed, and the canal decompressed with precision.',
        ],
        bullets: [
          'Less tissue damage: muscles are separated, not cut',
          'Faster recovery: many patients walk the same or next day',
          'Less pain and scarring: smaller wound, less medication',
          'Lower infection risk: smaller incision, shorter exposure',
        ],
      },
      {
        heading: 'Surgery is not the first step',
        paragraphs: [
          'Most slip discs and back pain improve with medicines, physiotherapy and time. Surgery is advised when there is progressive weakness, bladder or bowel involvement, or severe pain that fails proper conservative care. An honest assessment — including a second opinion with your MRI by video consultation — helps you decide.',
        ],
      },
    ],
    related: [
      { label: 'Spine disorders & consultation', path: '/spine-disorders' },
      { label: 'Book a video consultation', path: '/video-consultation' },
      { label: 'Patient education library', path: '/patient-education' },
    ],
  },
];
