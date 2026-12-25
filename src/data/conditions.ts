export interface ConditionPage {
  slug: string;
  h1: string;
  intro: string[];
  symptoms: string[];
  diagnosis: string[];
  treatments: { title: string; desc: string }[];
  whenToConsult: string[];
  marathi: string;
  faqs: { q: string; a: string }[];
  related: { label: string; path: string }[];
}

export const conditionPages: Record<string, ConditionPage> = {
  'stroke-treatment': {
    slug: 'stroke-treatment',
    h1: 'Stroke Treatment in Mumbai',
    intro: [
      'A stroke happens when blood flow to a part of the brain is suddenly blocked by a clot (ischaemic stroke) or when a blood vessel in the brain bursts (haemorrhagic stroke). Brain cells begin to die within minutes, which is why stroke is one of the few conditions where treatment within hours can change a person’s entire future — the difference between walking home and lifelong paralysis.',
      'As a hybrid neurosurgeon and neuroendovascular specialist in Mumbai, Dr. Nitin Naikwade treats both types of stroke: clot-busting medicine and mechanical thrombectomy for blocked arteries, and surgery or endovascular treatment when bleeding or swelling threatens the brain.',
    ],
    symptoms: [
      'Sudden weakness or numbness of the face, arm or leg, usually on one side (BE-FAST: Balance, Eyes, Face, Arms, Speech, Time)',
      'Sudden difficulty speaking or understanding speech',
      'Sudden loss or blurring of vision in one or both eyes',
      'Sudden severe headache with no known cause',
      'Sudden dizziness, loss of balance or difficulty walking',
      'Facial drooping on one side when smiling',
    ],
    diagnosis: [
      'Emergency CT scan of the brain to distinguish a clot from bleeding — treatment is opposite for the two, so this step is critical.',
      'CT angiography to locate the blocked or bleeding vessel.',
      'MRI brain in selected patients to see how much brain tissue can still be saved.',
      'Blood tests, ECG and blood pressure assessment to find the cause and guide safe treatment.',
    ],
    treatments: [
      {
        title: 'IV Thrombolysis (Clot-Busting Medicine)',
        desc: 'Medicines such as tenecteplase or alteplase dissolve the clot. They work best within 4.5 hours of symptom onset, and in carefully selected patients with salvageable brain tissue on advanced imaging, treatment windows can extend further. Earlier is always better — every minute counts.',
      },
      {
        title: 'Mechanical Thrombectomy',
        desc: 'For large clots blocking a major brain artery, a catheter is passed from the groin or wrist into the brain and the clot is physically removed with a stent retriever or suction device. This is usually done within 6 hours, and up to 24 hours in selected patients with salvageable tissue.',
      },
      {
        title: 'Brain Stenting / Angioplasty',
        desc: 'When stroke is caused by severe narrowing of a brain or neck artery, a stent can keep the artery open and reduce the risk of another stroke.',
      },
      {
        title: 'Surgery for Swelling or Bleeding',
        desc: 'If a large stroke causes dangerous brain swelling, or if there is bleeding, decompressive surgery or haematoma removal may be life-saving. Being dual-trained, Dr. Naikwade can move between endovascular and surgical treatment without losing time.',
      },
    ],
    whenToConsult: [
      'Immediately, as an emergency, if you or a family member has any stroke warning sign — call 112 or reach a stroke-ready hospital at once. Note the exact time symptoms began.',
      'After a TIA (mini-stroke) — brief weakness or speech difficulty that resolved. This is a warning of a bigger stroke and needs urgent evaluation.',
      'For a second opinion on carotid or intracranial artery narrowing found on a scan.',
      'For planning rehabilitation and secondary prevention after a stroke.',
    ],
    marathi:
      'स्ट्रोक म्हणजे मेंदूकडे जाणारा रक्तप्रवाह अचानक बंद पडणे किंवा मेंदूत रक्तस्राव होणे. तोंड वाकडे होणे, हात-पायात अशक्तपणा, बोलायला त्रास अशी लक्षणे दिसली तर वेळ वाया घालवू नका — लगेच ११२ वर फोन करा किंवा जवळच्या रुग्णालयात जा. पहिल्या काही तासांत उपचार मिळाल्यास मेंदू वाचवता येतो.',
    faqs: [
      {
        q: 'What is the golden hour in stroke?',
        a: 'The first 60 minutes after stroke onset, when the maximum amount of brain can be saved. Treatment does not stop after one hour — thrombolysis and thrombectomy have longer windows in selected patients — but outcomes are best when treatment starts earliest.',
      },
      {
        q: 'Can a stroke patient recover fully?',
        a: 'Recovery depends on the size and location of the stroke, how quickly blood flow was restored, and rehabilitation. Early treatment gives the best chance of independent recovery. No doctor can guarantee full recovery, which is why speed matters so much.',
      },
      {
        q: 'What should family members do first?',
        a: 'Note the exact time symptoms started, call 112, and go to the nearest hospital with CT scan and stroke treatment facilities. Do not give food, water or aspirin until a scan confirms the type of stroke, and do not wait to see if symptoms improve.',
      },
      {
        q: 'Is thrombectomy available for every stroke patient?',
        a: 'No. It helps when a large artery is blocked and there is still salvageable brain tissue. Imaging decides eligibility. Patients outside the window still benefit from medical management, prevention of complications and rehabilitation planning.',
      },
    ],
    related: [
      { label: 'Mechanical thrombectomy explained', path: '/mechanical-thrombectomy' },
      { label: 'Neuroendovascular surgery', path: '/neuroendovascular-surgery' },
      { label: 'Watch: Stenting in Stroke', path: '/videos/stenting-in-stroke' },
      { label: 'The Golden Hour in Stroke Treatment', path: '/patient-education/golden-hour-stroke-treatment' },
    ],
  },
  'brain-aneurysm': {
    slug: 'brain-aneurysm',
    h1: 'Brain Aneurysm Treatment in Mumbai',
    intro: [
      'A brain aneurysm is a weak, balloon-like bulge in the wall of a brain artery. Many aneurysms cause no symptoms and are found incidentally on a scan done for another reason. The danger is rupture, which causes bleeding around the brain (subarachnoid haemorrhage) — a life-threatening emergency often described as the worst headache of one’s life.',
      'Dr. Nitin Naikwade is dual-trained in both ways of securing an aneurysm — endovascular coiling from inside the vessel and microsurgical clipping from outside — so the recommendation is based on your aneurysm’s size, shape and location, not on which single technique a doctor happens to offer.',
    ],
    symptoms: [
      'Most unruptured aneurysms have no symptoms and are found on MRI/CT done for other reasons',
      'Sudden, extremely severe headache ("thunderclap" headache) if the aneurysm ruptures',
      'Nausea, vomiting, neck stiffness or sensitivity to light after rupture',
      'Double vision, drooping eyelid or a dilated pupil (pressure on nearby nerves)',
      'Seizure or loss of consciousness in severe bleeding',
      'Pain behind or above one eye in some large aneurysms',
    ],
    diagnosis: [
      'CT scan of the brain if rupture is suspected, to look for bleeding.',
      'CT angiography or MR angiography to locate and measure the aneurysm.',
      'Digital subtraction angiography (DSA) — the most detailed vessel imaging — to plan coiling or clipping precisely.',
      'Assessment of rupture risk based on size, location, shape, blood pressure, smoking and family history.',
    ],
    treatments: [
      {
        title: 'Endovascular Coiling',
        desc: 'A micro-catheter is guided from the groin or wrist into the aneurysm, and soft platinum coils are packed inside it. Blood clots around the coils and seals the aneurysm from within — without opening the skull. Recovery is usually faster.',
      },
      {
        title: 'Flow-Diverting Stent',
        desc: 'For wide-necked or complex aneurysms, a fine-mesh stent placed in the parent artery diverts blood flow away from the aneurysm, allowing it to shrink and heal over months.',
      },
      {
        title: 'Microsurgical Clipping',
        desc: 'Through a small opening in the skull, a titanium clip is placed across the neck of the aneurysm, permanently excluding it from circulation. Clipping is very durable and preferred for certain locations and shapes.',
      },
      {
        title: 'Observation with Surveillance',
        desc: 'Small, low-risk unruptured aneurysms may be safely watched with periodic imaging, blood pressure control and stopping smoking. The decision balances rupture risk against treatment risk.',
      },
    ],
    whenToConsult: [
      'Immediately as an emergency for a sudden worst-ever headache, vomiting, seizure or unconsciousness — call 112.',
      'If an aneurysm was found on your MRI/CT report, even without symptoms, for a rupture-risk assessment.',
      'If two or more close relatives have had brain aneurysms or brain haemorrhage.',
      'For a second opinion before deciding between coiling, clipping and observation.',
    ],
    marathi:
      'मेंदूतील रक्तवाहिनीवर फुग्यासारखा भाग तयार होणे म्हणजे ब्रेन एन्युरिझम. तो फुटला तर मेंदूत गंभीर रक्तस्राव होतो. अचानक अतिशय तीव्र डोकेदुखी झाल्यास ताबडतोब रुग्णालयात जा. एन्युरिझमवर कॉइलिंग (वाहिनीच्या आतून) किंवा क्लिपिंग (शस्त्रक्रियेने) असे उपचार उपलब्ध आहेत.',
    faqs: [
      {
        q: 'Coiling vs clipping — which is better?',
        a: 'Neither is universally better. Coiling avoids opening the skull and usually means faster recovery; clipping is more durable for some aneurysm shapes and locations. A hybrid neurosurgeon trained in both can recommend based purely on your anatomy.',
      },
      {
        q: 'Does every aneurysm need treatment?',
        a: 'No. Small aneurysms in low-risk locations may be observed with regular scans. Treatment is advised when rupture risk outweighs procedural risk. This decision needs detailed imaging review.',
      },
      {
        q: 'Can an aneurysm be treated without opening the skull?',
        a: 'Yes — endovascular coiling and flow-diverting stents treat many aneurysms entirely from inside the blood vessel through a small puncture in the groin or wrist.',
      },
      {
        q: 'What increases rupture risk?',
        a: 'Larger size, certain locations, irregular shape, uncontrolled blood pressure, smoking and previous bleeding from another aneurysm. Controlling blood pressure and quitting smoking genuinely reduce risk.',
      },
    ],
    related: [
      { label: 'Coiling vs clipping explained', path: '/patient-education/brain-aneurysm-coiling-vs-clipping' },
      { label: 'Watch: Aneurysm closed without opening the skull', path: '/videos/brain-aneurysm-without-opening-skull' },
      { label: 'Brain haemorrhage care', path: '/brain-haemorrhage' },
      { label: 'Neuroendovascular surgery', path: '/neuroendovascular-surgery' },
    ],
  },
  'brain-haemorrhage': {
    slug: 'brain-haemorrhage',
    h1: 'Brain Haemorrhage Treatment in Mumbai',
    intro: [
      'Brain haemorrhage means bleeding inside the brain tissue or the spaces around it. Common causes include uncontrolled high blood pressure, a ruptured aneurysm, an arteriovenous malformation (AVM), blood-thinning medicines, and head injury. Because the skull is a closed box, accumulating blood raises pressure and injures surrounding brain — making this a neurosurgical emergency.',
      'Care has two goals: stop the bleeding and relieve pressure, and find and treat the cause so it does not bleed again. Dr. Nitin Naikwade’s dual training covers both — surgery to remove the clot and endovascular treatment of aneurysms and AVMs that caused it.',
    ],
    symptoms: [
      'Sudden severe headache, often with vomiting',
      'Weakness or numbness on one side of the body',
      'Difficulty speaking, confusion or drowsiness',
      'Seizure',
      'Loss of consciousness',
      'Vision changes or unequal pupils in severe cases',
    ],
    diagnosis: [
      'Emergency CT scan to confirm bleeding, its size and location.',
      'CT angiography to look for an aneurysm, AVM or other vascular cause.',
      'MRI in selected patients, especially younger patients or unusual bleed locations.',
      'Blood pressure, blood sugar, clotting tests and medicine review (especially blood thinners).',
    ],
    treatments: [
      {
        title: 'Intensive Medical Care',
        desc: 'Careful blood pressure control, reversal of blood thinners when needed, seizure prevention and close neurological monitoring in ICU. Many small haemorrhages are managed this way.',
      },
      {
        title: 'Surgical Clot Removal',
        desc: 'For large or worsening bleeds causing pressure, surgery removes the haematoma and relieves pressure on the brain. Timing and approach depend on location and the patient’s condition.',
      },
      {
        title: 'Endovascular Treatment of the Cause',
        desc: 'If an aneurysm or AVM caused the bleed, coiling or embolization secures it from inside the vessel to prevent re-bleeding — often the most urgent step.',
      },
      {
        title: 'External Ventricular Drain / Decompression',
        desc: 'When blood blocks fluid circulation or swelling is severe, a drain or decompressive surgery can be life-saving.',
      },
    ],
    whenToConsult: [
      'Immediately as an emergency for sudden severe headache, weakness, seizure or reduced consciousness — call 112.',
      'If a family member is admitted with brain haemorrhage and you want a neurosurgical second opinion on surgery vs medical care.',
      'After recovery, to identify and treat the underlying cause and reduce re-bleed risk.',
      'If you take blood thinners and have had a head injury, even if you feel well.',
    ],
    marathi:
      'मेंदूत रक्तस्राव होणे ही गंभीर आपत्कालीन स्थिती आहे. अचानक तीव्र डोकेदुखी, उलटी, अशक्तपणा किंवा बेशुद्धी अशी लक्षणे दिसली तर लगेच ११२ वर फोन करा. रक्तदाब नियंत्रणात ठेवणे हा रक्तस्राव रोखण्याचा सर्वात महत्त्वाचा उपाय आहे.',
    faqs: [
      {
        q: 'Is surgery always needed for brain haemorrhage?',
        a: 'No. Small bleeds in stable patients are often managed medically in ICU. Surgery helps selected patients — large clots, worsening pressure, or bleeds in accessible locations. The decision is individual and time-sensitive.',
      },
      {
        q: 'Can brain haemorrhage be prevented?',
        a: 'Controlling blood pressure is the single most effective step. Also important: not smoking, limiting alcohol, managing diabetes, and using blood thinners only as prescribed with regular monitoring.',
      },
      {
        q: 'What is the recovery like?',
        a: 'Recovery varies widely with bleed size, location and how quickly treatment began. Rehabilitation — physiotherapy, speech and occupational therapy — plays a major role over weeks to months.',
      },
      {
        q: 'Why did the haemorrhage happen at a young age?',
        a: 'In younger patients, causes like AVM, aneurysm or cavernoma are more likely than blood pressure alone. Detailed vessel imaging is essential to find and treat the cause.',
      },
    ],
    related: [
      { label: 'Brain aneurysm treatment', path: '/brain-aneurysm' },
      { label: 'Stroke treatment', path: '/stroke-treatment' },
      { label: 'Neuroendovascular surgery', path: '/neuroendovascular-surgery' },
      { label: 'Book a video consultation', path: '/video-consultation' },
    ],
  },
  'neuroendovascular-surgery': {
    slug: 'neuroendovascular-surgery',
    h1: 'Neuroendovascular Surgery in Mumbai',
    intro: [
      'Neuroendovascular surgery treats diseases of the brain’s blood vessels from the inside, using thin catheters guided through arteries — usually from a small puncture in the groin or wrist. There is no skull incision, and many procedures need only a short hospital stay.',
      'Dr. Nitin Naikwade completed a Fellowship in Neuroendovascular Intervention (SNVI) under Dr Nitin Dange, in addition to MCh Neurosurgery. This hybrid training means endovascular treatment is planned with full knowledge of the surgical alternative — and if a procedure ever needs surgical backup, it is immediately available.',
    ],
    symptoms: [
      'Conditions treated are often found on scans: aneurysm, AVM, arterial narrowing, dural fistula',
      'Stroke symptoms from a blocked brain artery (emergency)',
      'Pulsatile ringing in the ear or red, bulging eye (possible fistula)',
      'Repeated TIAs (mini-strokes) from a narrowed artery',
      'Brain tumour with rich blood supply planned for embolization before surgery',
    ],
    diagnosis: [
      'CT/MR angiography for initial vessel mapping.',
      'Digital subtraction angiography (DSA) — catheter-based imaging that shows brain vessels in the highest detail and doubles as the route for treatment.',
      'Perfusion imaging in stroke to identify salvageable brain tissue.',
      'Review of previous scans and reports during consultation, including by video consultation for patients outside Mumbai.',
    ],
    treatments: [
      {
        title: 'Cerebral Angiography (DSA)',
        desc: 'The gold-standard test for brain blood vessels, used to diagnose aneurysms, AVMs, fistulas and narrowing before deciding treatment.',
      },
      {
        title: 'Aneurysm Coiling & Flow Diversion',
        desc: 'Sealing brain aneurysms from inside with platinum coils or flow-diverting stents, avoiding open skull surgery in suitable cases.',
      },
      {
        title: 'Mechanical Thrombectomy',
        desc: 'Emergency clot removal in acute stroke to restore blood flow to the brain.',
      },
      {
        title: 'Embolization (AVM, Fistula, Tumour)',
        desc: 'Blocking abnormal vessels with liquid embolic agents or particles — as a cure for some fistulas, or to make AVM/tumour surgery safer.',
      },
      {
        title: 'Brain Angioplasty & Stenting',
        desc: 'Opening severely narrowed neck or brain arteries with balloon and stent to prevent stroke.',
      },
    ],
    whenToConsult: [
      'If your scan shows a brain aneurysm, AVM, fistula or arterial narrowing.',
      'For a second opinion on whether your condition needs coiling, clipping, stenting or observation.',
      'After a TIA or minor stroke with a narrowed artery on imaging.',
      'Before brain tumour surgery, to ask whether pre-operative embolization would help.',
    ],
    marathi:
      'न्यूरोएंडोव्हॅस्क्युलर शस्त्रक्रिया म्हणजे कवटी न उघडता, मांडी किंवा मनगटातून बारीक नळी (कॅथेटर) मेंदूच्या रक्तवाहिन्यांपर्यंत नेऊन आतून उपचार करणे. एन्युरिझम, स्ट्रोकचा गुठळा, AVM अशा आजारांवर ही पद्धत वापरली जाते.',
    faqs: [
      {
        q: 'Is neuroendovascular surgery safe?',
        a: 'It is minimally invasive and avoids a skull incision, but like all brain procedures it carries risks such as bleeding, stroke or vessel injury. Risks and alternatives are discussed in detail before consent, based on your specific anatomy.',
      },
      {
        q: 'How long is the hospital stay?',
        a: 'Diagnostic angiography is often a day-care or one-night procedure. Coiling, stenting and embolization typically need a short stay for monitoring. Exact duration depends on the procedure and recovery.',
      },
      {
        q: 'Will I be awake during the procedure?',
        a: 'Many procedures are done under local anaesthesia with sedation; complex or emergency cases may need general anaesthesia. This is planned with the anaesthesia team beforehand.',
      },
      {
        q: 'Can I consult from outside Mumbai?',
        a: 'Yes. Video consultations are available across India by prior appointment, daily 7–10 PM. Share your scans and reports on WhatsApp before the call so the discussion is specific to your case.',
      },
    ],
    related: [
      { label: 'Mechanical thrombectomy', path: '/mechanical-thrombectomy' },
      { label: 'Brain aneurysm treatment', path: '/brain-aneurysm' },
      { label: 'What is a hybrid neurosurgeon?', path: '/patient-education/what-is-a-hybrid-neurosurgeon' },
      { label: 'Book a video consultation', path: '/video-consultation' },
    ],
  },
  'mechanical-thrombectomy': {
    slug: 'mechanical-thrombectomy',
    h1: 'Mechanical Thrombectomy in Mumbai',
    intro: [
      'Mechanical thrombectomy is an emergency catheter procedure that physically removes a large blood clot blocking a major brain artery during an acute ischaemic stroke. When a big vessel is blocked, clot-busting medicine alone often cannot open it — thrombectomy can, restoring blood flow and giving the brain a chance to recover.',
      'Time is brain: roughly 1.9 million neurons are lost every minute a large artery remains blocked. Thrombectomy is usually performed within 6 hours of symptom onset, and in selected patients with salvageable brain tissue on advanced imaging, up to 24 hours.',
    ],
    symptoms: [
      'Sudden weakness of face, arm or leg on one side',
      'Sudden speech difficulty or inability to understand',
      'Sudden vision loss, gaze deviation or neglect of one side',
      'Severe stroke symptoms suggesting a large vessel blockage',
      'Symptoms beginning within the last 24 hours — still call emergency services immediately',
    ],
    diagnosis: [
      'Emergency CT brain to exclude bleeding.',
      'CT angiography to confirm a large vessel occlusion (blocked major artery).',
      'CT perfusion or MRI in later windows to check for salvageable brain tissue.',
      'Rapid assessment of time of onset, blood pressure, sugar and blood-thinner use.',
    ],
    treatments: [
      {
        title: 'Stent Retriever Thrombectomy',
        desc: 'A tiny self-expanding stent is deployed across the clot, integrates with it, and is withdrawn, pulling the clot out and reopening the artery.',
      },
      {
        title: 'Aspiration Thrombectomy',
        desc: 'A large-bore catheter is advanced to the clot face and continuous suction removes the clot. Often combined with a stent retriever.',
      },
      {
        title: 'Combined IV Thrombolysis + Thrombectomy',
        desc: 'Eligible patients receive clot-busting medicine first, then proceed immediately to thrombectomy — the two treatments complement each other.',
      },
      {
        title: 'Rescue Stenting',
        desc: 'If the artery remains narrowed or re-blocks due to underlying stenosis, angioplasty and stenting may be performed in the same sitting.',
      },
    ],
    whenToConsult: [
      'This is an emergency treatment — call 112 immediately for any stroke symptoms; do not book an online consultation first.',
      'Families of a patient admitted with large vessel stroke may seek an urgent second opinion on thrombectomy eligibility.',
      'After thrombectomy, for follow-up imaging, secondary prevention and rehabilitation planning.',
    ],
    marathi:
      'मेकॅनिकल थ्रॉम्बेक्टॉमी म्हणजे स्ट्रोकमध्ये मेंदूची मोठी रक्तवाहिनी बंद करणारी गुठळी कॅथेटरने प्रत्यक्ष बाहेर काढणे. लक्षणे सुरू झाल्यापासून लवकरात लवकर रुग्णालयात पोहोचणे अत्यंत महत्त्वाचे आहे — प्रत्येक मिनिटाला मेंदूचे नुकसान वाढते.',
    faqs: [
      {
        q: 'What is the time window for thrombectomy?',
        a: 'Standard window is within 6 hours of onset. Selected patients with salvageable tissue on perfusion imaging can be treated up to 24 hours. Earlier treatment consistently gives better recovery, so never delay reaching hospital.',
      },
      {
        q: 'How is thrombectomy different from clot-busting injection?',
        a: 'The injection (thrombolysis) dissolves clot chemically and works best for smaller clots within 4.5 hours. Thrombectomy physically extracts large clots that medicines usually cannot open. Many patients receive both.',
      },
      {
        q: 'What are the risks?',
        a: 'Risks include bleeding in the brain, vessel injury, clot moving to another artery, and groin puncture complications. These are weighed against the very high risk of severe disability if a large artery stays blocked.',
      },
      {
        q: 'Which hospital should we go to?',
        a: 'The nearest hospital with emergency CT and stroke treatment, ideally with thrombectomy capability. Call 112 and state it is a suspected stroke with the time symptoms began.',
      },
    ],
    related: [
      { label: 'Stroke treatment in Mumbai', path: '/stroke-treatment' },
      { label: 'The Golden Hour in Stroke Treatment', path: '/patient-education/golden-hour-stroke-treatment' },
      { label: 'Watch: Stenting in Stroke', path: '/videos/stenting-in-stroke' },
      { label: 'Neuroendovascular surgery', path: '/neuroendovascular-surgery' },
    ],
  },
  'spine-disorders': {
    slug: 'spine-disorders',
    h1: 'Spine Disorders & Spine Surgery Consultation in Mumbai',
    intro: [
      'Spine disorders — slip disc (disc prolapse), sciatica, spinal canal stenosis, spondylolisthesis, spinal tumours and instability — are among the commonest causes of back pain, leg pain and difficulty walking. Most back pain does not need surgery. The key is an accurate diagnosis: which structure is causing pain, whether a nerve is compressed, and whether conservative treatment will work.',
      'Dr. Nitin Naikwade evaluates spine conditions with a surgery-last approach: medicines, physiotherapy and lifestyle measures first, and minimally invasive or microsurgical spine surgery only when there is a clear structural problem that conservative care cannot fix.',
    ],
    symptoms: [
      'Back or neck pain radiating into the leg or arm (sciatica / radicular pain)',
      'Numbness, tingling or weakness in leg, foot, arm or hand',
      'Pain worsening on walking and easing on sitting or bending forward (stenosis)',
      'Difficulty walking, imbalance or frequent falls',
      'Loss of bladder or bowel control — a surgical emergency (cauda equina syndrome)',
      'Back pain with fever, weight loss, or after significant injury — needs prompt evaluation',
    ],
    diagnosis: [
      'Detailed history and neurological examination to localise the problem level.',
      'MRI spine to see discs, nerves and canal narrowing; X-ray for alignment and instability.',
      'CT in selected cases (bone detail, calcified disc, post-surgical spine).',
      'Blood tests when infection or tumour is suspected.',
    ],
    treatments: [
      {
        title: 'Conservative Care',
        desc: 'Medicines, structured physiotherapy, posture and activity modification, and weight management. Most slip discs improve significantly without surgery over 6–12 weeks.',
      },
      {
        title: 'Minimally Invasive Spine Surgery',
        desc: 'Through small incisions and tubular retractors, herniated disc material is removed and nerves decompressed with less muscle damage, less pain and faster return to work.',
      },
      {
        title: 'Microsurgical Decompression',
        desc: 'Under the operating microscope, precise removal of disc, bone or ligament compressing the spinal cord or nerves in stenosis.',
      },
      {
        title: 'Spinal Stabilisation / Fusion',
        desc: 'For instability, spondylolisthesis or deformity, screws and rods stabilise the spine when decompression alone is not enough.',
      },
    ],
    whenToConsult: [
      'Leg pain with weakness, foot drop, or numbness that is progressing.',
      'Bladder or bowel difficulty with back pain — emergency, go to hospital immediately.',
      'Back/leg pain not improving after 6 weeks of proper conservative treatment.',
      'You have been advised spine surgery and want a second opinion before deciding — video consultation with your MRI is available across India.',
    ],
    marathi:
      'कंबरदुखी, सायटिका (पायात जाणारे दुखणे), स्लिप डिस्क अशा तक्रारींमध्ये बहुतेक वेळा शस्त्रक्रियेशिवाय उपचार होतो. पायात अशक्तपणा, लघवी-शौचावर नियंत्रण जाणे अशी लक्षणे असल्यास ताबडतोब डॉक्टरांना भेटा.',
    faqs: [
      {
        q: 'Does a slip disc always need surgery?',
        a: 'No. Most slip discs improve with medicines, physiotherapy and time. Surgery is advised for progressive weakness, bladder/bowel involvement, or severe pain that does not settle with proper conservative care.',
      },
      {
        q: 'How soon can I walk after minimally invasive spine surgery?',
        a: 'Many patients walk the same day or next day and return to desk work in a few weeks. Exact recovery depends on the procedure and your overall health; a graded activity plan is given after surgery.',
      },
      {
        q: 'Can I get a spine opinion without travelling to Mumbai?',
        a: 'Yes. Book a video consultation (daily 7–10 PM, prior appointment) and share your MRI images and reports on WhatsApp beforehand. If examination or surgery is needed, that is planned in Mumbai.',
      },
      {
        q: 'Is bed rest good for back pain?',
        a: 'Prolonged bed rest usually worsens back pain and stiffness. Staying gently active, as advised, with physiotherapy-guided exercises is generally better, except in specific conditions your doctor identifies.',
      },
    ],
    related: [
      { label: 'Minimally invasive spine surgery: what to expect', path: '/patient-education/minimally-invasive-spine-surgery' },
      { label: 'Book a video consultation', path: '/video-consultation' },
      { label: 'About Dr. Nitin Naikwade', path: '/doctors/dr-nitin-naikwade' },
      { label: 'All conditions treated', path: '/conditions' },
    ],
  },
  'epilepsy-surgery': {
    slug: 'epilepsy-surgery',
    h1: 'Epilepsy Surgery in Mumbai',
    intro: [
      'Epilepsy is a condition in which abnormal electrical activity in the brain causes recurrent seizures. For most people, anti-seizure medicines control seizures well. But when seizures continue despite two or more appropriate medicines tried at adequate doses — called drug-resistant epilepsy — surgery can be a life-changing option that many families are never told about.',
      'Dr. Ashvini Mahamuni (Naikwade) specialises in epilepsy surgery, along with cerebrovascular, pediatric and microvascular neurosurgery. Her approach starts with a careful pre-surgical evaluation to find exactly where seizures begin, because the goal is precise: remove or disconnect the seizure focus while protecting memory, language, vision and movement.',
    ],
    symptoms: [
      'Seizures continuing despite regular anti-seizure medication',
      'Episodes of staring, unresponsiveness or lip-smacking (focal seizures, often from the temporal lobe)',
      'A rising sensation in the stomach, déjà vu, or sudden fear before a seizure (aura)',
      'Jerking of one limb, or convulsions with loss of consciousness',
      'Seizures causing falls, injuries, or affecting school, work, driving and independence',
      'A known brain lesion on MRI — tumour, scar (gliosis), cavernoma or hippocampal sclerosis — with seizures',
    ],
    diagnosis: [
      'Detailed seizure history and review of every medicine tried, its dose and response.',
      'MRI brain with an epilepsy protocol to look for hippocampal sclerosis, cortical dysplasia, tumour or scar.',
      'EEG and video-EEG monitoring to record seizures and localise where they start.',
      'Neuropsychological testing, and in selected cases PET/SPECT or invasive EEG, to map memory and language before any surgery.',
      'Joint discussion with neurology — epilepsy surgery is always a team decision.',
    ],
    treatments: [
      {
        title: 'Resective Surgery (e.g. Temporal Lobectomy)',
        desc: 'When seizures arise from one well-defined area — most commonly the temporal lobe in hippocampal sclerosis — removing that focus can stop seizures completely in a majority of carefully selected patients. Surgery is planned around memory and language mapping.',
      },
      {
        title: 'Lesionectomy',
        desc: 'Removal of a seizure-causing lesion such as a low-grade tumour, cavernoma or area of cortical dysplasia, together with the surrounding epileptogenic tissue where safe.',
      },
      {
        title: 'Disconnection Procedures',
        desc: 'For seizures spreading from one hemisphere or arising from areas that cannot be removed, procedures such as corpus callosotomy or hemispheric disconnection reduce seizure spread and severity, especially in children.',
      },
      {
        title: 'Vagus Nerve Stimulation (VNS)',
        desc: 'A small device implanted under the skin of the chest sends gentle pulses to the vagus nerve, reducing seizure frequency in patients who are not candidates for resective surgery.',
      },
      {
        title: 'Medicine Optimisation & Follow-up',
        desc: 'Not everyone needs surgery. Sometimes the right step is rationalising medicines, treating triggers, and structured follow-up — with surgery reconsidered if seizures remain uncontrolled.',
      },
    ],
    whenToConsult: [
      'Seizures continue after two appropriate anti-seizure medicines — this is the point at which guidelines recommend epilepsy-surgery evaluation, not after years of adding medicines.',
      'Your MRI shows a lesion that could be causing seizures.',
      'Seizures are affecting your child’s development, schooling or safety.',
      'You want a second opinion on whether surgery could help you or your family member.',
      'Immediately as an emergency if a seizure lasts more than 5 minutes, repeats without regaining consciousness, or causes injury — call 112.',
    ],
    marathi:
      'अपस्मार (फिट्स) औषधांनी नियंत्रणात येत नसतील, तर शस्त्रक्रिया हा प्रभावी पर्याय असू शकतो. मेंदूच्या ज्या भागातून फिट्स सुरू होतात तो भाग अचूक शोधून काढल्यास अनेक रुग्ण फिट्समुक्त होतात. दोन औषधे वापरूनही फिट्स येत असतील तर उशीर न करता तज्ज्ञांचा सल्ला घ्या.',
    faqs: [
      {
        q: 'When should epilepsy surgery be considered?',
        a: 'When seizures continue despite two appropriately chosen anti-seizure medicines at adequate doses. At that point, the chance that a third medicine will fully control seizures is low, and a surgical evaluation should be offered — earlier evaluation generally means better outcomes, especially in children.',
      },
      {
        q: 'Can surgery stop seizures completely?',
        a: 'In well-selected patients, such as temporal lobe epilepsy with hippocampal sclerosis, a majority become seizure-free after surgery. Results depend on the cause, location and completeness of evaluation. No outcome can be guaranteed, which is why the pre-surgical workup is so detailed.',
      },
      {
        q: 'Is epilepsy surgery risky for memory or speech?',
        a: 'The evaluation specifically maps memory and language areas so surgery avoids them. Risks and expected benefits for your case are discussed in detail before any decision, and surgery is advised only when benefit clearly outweighs risk.',
      },
      {
        q: 'Can I consult from outside Mumbai?',
        a: 'Yes. Video consultations are available across India by prior appointment. Share your MRI, EEG reports and medicine history on WhatsApp before the call so the discussion is specific to your case.',
      },
    ],
    related: [
      { label: 'About Dr. Ashvini Mahamuni (Naikwade)', path: '/doctors/dr-ashvini-mahamuni' },
      { label: 'Pediatric neurosurgery', path: '/pediatric-neurosurgery' },
      { label: 'Brain haemorrhage care', path: '/brain-haemorrhage' },
      { label: 'Book a video consultation', path: '/video-consultation' },
    ],
  },
  'pediatric-neurosurgery': {
    slug: 'pediatric-neurosurgery',
    h1: 'Pediatric Neurosurgery in Mumbai',
    intro: [
      'Pediatric neurosurgery deals with brain and spine conditions in infants and children — hydrocephalus (excess fluid in the brain), brain and spinal tumours, congenital conditions such as spina bifida and craniosynostosis, epilepsy, head injury, and vascular conditions. Children are not small adults: their brains are developing, and treatment decisions must protect growth, learning and future independence.',
      'Dr. Ashvini Mahamuni (Naikwade) specialises in pediatric neurosurgery along with epilepsy, cerebrovascular and microvascular neurosurgery. Her philosophy is simple: neurosurgery is not just about operating on the brain, but about restoring thought, function, and hope — for a child, that means protecting the whole future ahead of them.',
    ],
    symptoms: [
      'Rapidly increasing head size, bulging soft spot (fontanelle), vomiting or unusual sleepiness in an infant — possible hydrocephalus',
      'Seizures in a child, especially with developmental delay or regression',
      'Persistent headache with early-morning vomiting, vision changes or imbalance',
      'Weakness, stiffness or change in walking; loss of previously learned skills',
      'A swelling on the back or head present since birth (spina bifida, encephalocele)',
      'Abnormal head shape in an infant (possible craniosynostosis)',
      'Head injury with vomiting, drowsiness, seizure or unequal pupils — emergency',
    ],
    diagnosis: [
      'Detailed history and developmental assessment with the parents.',
      'MRI brain/spine — the mainstay for tumours, hydrocephalus and congenital conditions; ultrasound through the fontanelle in young infants.',
      'CT scan in emergencies such as head injury or acute hydrocephalus.',
      'EEG when seizures are part of the picture, and eye examination for pressure signs.',
      'Discussion with pediatric neurology, pediatric anaesthesia and other specialists as a team.',
    ],
    treatments: [
      {
        title: 'Hydrocephalus Treatment (Shunt / ETV)',
        desc: 'Excess cerebrospinal fluid is diverted with a ventriculoperitoneal (VP) shunt, or an internal bypass is created endoscopically (endoscopic third ventriculostomy) in suitable children — relieving pressure and protecting brain development.',
      },
      {
        title: 'Brain & Spinal Tumour Surgery',
        desc: 'Microsurgical removal of tumours with the goal of maximum safe resection, planned around the child’s age, tumour location and function. Tissue diagnosis then guides further treatment with pediatric oncology.',
      },
      {
        title: 'Congenital Condition Surgery',
        desc: 'Repair of spina bifida and related conditions, and surgery for craniosynostosis to allow normal brain growth and head shape, timed carefully in infancy.',
      },
      {
        title: 'Pediatric Epilepsy Surgery',
        desc: 'For children whose seizures do not respond to medicines, resective or disconnection surgery can stop seizures and protect development — earlier evaluation gives better developmental outcomes.',
      },
      {
        title: 'Head Injury Care',
        desc: 'Emergency evaluation and surgery when needed for bleeding or swelling after head injury, with close monitoring and family guidance through recovery.',
      },
    ],
    whenToConsult: [
      'Your baby’s head is growing faster than expected, or the soft spot bulges when calm and upright.',
      'Your child has seizures that medicines are not controlling.',
      'A scan has shown a brain/spinal tumour, hydrocephalus or a congenital condition, and you need a clear plan or second opinion.',
      'Developmental regression — loss of speech, walking or skills your child had already gained.',
      'Immediately as an emergency after head injury with vomiting, drowsiness or seizure — call 112 or go to the nearest hospital.',
    ],
    marathi:
      'लहान मुलांच्या मेंदू व मणक्याच्या आजारांवर उपचार म्हणजे पेडियाट्रिक न्यूरोसर्जरी. बाळाचे डोके झपाट्याने वाढणे, फिट्स येणे, शिकलेली कौशल्ये विसरणे अशी लक्षणे दिसल्यास उशीर करू नका. लवकर निदान व उपचार झाल्यास मुलाच्या विकासाचे रक्षण करता येते.',
    faqs: [
      {
        q: 'Is brain surgery safe in small children?',
        a: 'Pediatric neurosurgery is performed with specialised pediatric anaesthesia, magnification and monitoring. Every surgery carries risk, which is discussed honestly with parents, but delaying necessary surgery — for example in hydrocephalus — usually carries greater risk to development.',
      },
      {
        q: 'What is a VP shunt, and will my child need it forever?',
        a: 'A VP shunt is a thin tube that drains excess fluid from the brain to the abdomen. Some children need it long-term with periodic follow-up; others may later become shunt-independent or be treated with endoscopic surgery. Regular follow-up is essential either way.',
      },
      {
        q: 'My child has epilepsy. When is surgery considered?',
        a: 'When seizures continue despite two appropriate medicines, a surgical evaluation is recommended. In children, uncontrolled seizures themselves harm development, so early referral matters — do not wait for years of medicine changes.',
      },
      {
        q: 'Can we take a second opinion by video consultation?',
        a: 'Yes. Video consultations are available across India by prior appointment. Share your child’s scans and reports on WhatsApp before the call, and keep the child’s growth and development history ready.',
      },
    ],
    related: [
      { label: 'About Dr. Ashvini Mahamuni (Naikwade)', path: '/doctors/dr-ashvini-mahamuni' },
      { label: 'Epilepsy surgery', path: '/epilepsy-surgery' },
      { label: 'Brain haemorrhage care', path: '/brain-haemorrhage' },
      { label: 'Book a video consultation', path: '/video-consultation' },
    ],
  },
  'brain-tumour': {
    slug: 'brain-tumour',
    h1: 'Brain Tumour Treatment in Mumbai',
    intro: [
      'A brain tumour is an abnormal growth of cells inside the skull. Tumours may be benign (slow-growing, non-cancerous) or malignant, and they may start in the brain itself or spread from elsewhere in the body. Because the skull is a closed box, even a benign tumour can cause serious problems by pressing on the brain — which is why every brain tumour needs a careful, individual plan rather than a rushed decision.',
      'At 360 Brain & Spine in Mumbai, brain tumours are evaluated jointly by Dr. Nitin Naikwade and Dr. Ashvini Mahamuni (Naikwade). Your MRI is reviewed in detail, the likely type and location of the tumour are explained in simple language, and the options — observation with repeat imaging, biopsy, surgical removal, or referral for radiation and medical oncology — are discussed honestly, including when surgery is not the right first step.',
    ],
    symptoms: [
      'Headache that is new, progressively worsening, worse in the morning, or wakes you from sleep',
      'Seizures (fits) for the first time in adult life',
      'Weakness, numbness or clumsiness of the arm or leg, usually on one side',
      'Difficulty speaking, understanding speech, or finding words',
      'Vision changes — blurring, double vision, or loss of part of the visual field',
      'Changes in personality, behaviour, memory or concentration noticed by family',
      'Vomiting without nausea, imbalance, or difficulty walking',
    ],
    diagnosis: [
      'MRI brain with contrast is the key investigation — it shows the tumour’s size, location and relationship to important brain areas and blood vessels.',
      'Advanced MRI sequences (perfusion, spectroscopy, functional MRI or tractography) in selected patients to plan safe surgery.',
      'CT scan when MRI is not possible, or to look for calcification and bone involvement.',
      'Blood tests and, where needed, body imaging to check whether the tumour has spread from elsewhere.',
      'Biopsy or surgical removal provides tissue for histopathology — the final diagnosis of tumour type and grade is made only after this report.',
    ],
    treatments: [
      {
        title: 'Microsurgical Tumour Removal',
        desc: 'Removal of the tumour under an operating microscope, aiming for maximum safe removal while protecting speech, movement and vision. The extent of removal depends on the tumour’s type and location and is discussed before surgery.',
      },
      {
        title: 'Biopsy',
        desc: 'When a tumour lies deep or in a critical area, a small tissue sample is taken first to identify its type. Treatment is then planned on the basis of the pathology report rather than guesswork.',
      },
      {
        title: 'Endovascular Embolization (Selected Tumours)',
        desc: 'Some tumours have a rich blood supply. Blocking the feeding vessels from inside, through a catheter, before surgery can reduce blood loss and make removal safer. As a hybrid neurosurgeon, Dr. Naikwade can combine embolization and surgery in one treatment plan.',
      },
      {
        title: 'Observation With Serial Imaging',
        desc: 'Small, slow-growing tumours without symptoms are sometimes best watched with repeat MRI at planned intervals, avoiding surgery until — and unless — it becomes necessary.',
      },
      {
        title: 'Radiation & Medical Oncology Referral',
        desc: 'Many tumours need radiotherapy, chemotherapy or targeted therapy after surgery, and some are treated primarily without surgery. We coordinate referral and follow-up so your treatment does not stop at the operation.',
      },
    ],
    whenToConsult: [
      'As soon as a brain tumour is reported on a CT or MRI — even if you feel well. Early evaluation gives the widest range of options.',
      'For a second opinion before brain surgery, especially if you have been told the tumour is inoperable or surgery is very high risk.',
      'If headache is worsening, seizures have started, or weakness or speech difficulty is progressing — do not wait for a routine appointment; seek urgent care.',
      'For follow-up planning after tumour surgery, including review of histopathology and decisions about further treatment.',
    ],
    marathi:
      'मेंदूतील गाठ म्हणजे मेंदूत वाढणारी असामान्य पेशींची वाढ. ती सौम्य (हळू वाढणारी) किंवा घातक असू शकते. सतत वाढणारी डोकेदुखी, पहिल्यांदाच फिट्स येणे, हात-पायात अशक्तपणा किंवा बोलायला त्रास अशी लक्षणे दिसल्यास MRI तपासणी करून घ्या. प्रत्येक गाठीवर लगेच शस्त्रक्रिया लागतेच असे नाही — गाठीचा प्रकार व जागा पाहून योग्य निर्णय घेतला जातो.',
    faqs: [
      {
        q: 'Does every brain tumour need surgery?',
        a: 'No. Small, slow-growing tumours without symptoms may be observed with repeat MRI. Some tumours are treated mainly with radiation or medicines. Surgery is advised when the tumour is causing symptoms, growing, or when tissue diagnosis will change treatment.',
      },
      {
        q: 'Can a brain tumour be cured?',
        a: 'It depends on the type and grade of the tumour. Many benign tumours can be completely removed. Malignant tumours usually need combined treatment and long-term follow-up. Your doctors will explain what is realistic in your case after reviewing the MRI and, where available, the pathology report.',
      },
      {
        q: 'What are the risks of brain tumour surgery?',
        a: 'Risks depend on the tumour’s location and include bleeding, infection, seizures, and weakness or speech difficulty if the tumour lies near critical brain areas. These risks, and how they are minimised, are discussed in detail before any surgery. No outcome can be guaranteed.',
      },
      {
        q: 'Can I take a second opinion by video consultation?',
        a: 'Yes. Video consultations are available across India by prior appointment, daily 7–10 PM. Share your MRI images and reports on WhatsApp before the call so the discussion is specific to your scan.',
      },
    ],
    related: [
      { label: 'About Dr. Nitin Naikwade', path: '/doctors/dr-nitin-naikwade' },
      { label: 'About Dr. Ashvini Mahamuni (Naikwade)', path: '/doctors/dr-ashvini-mahamuni' },
      { label: 'Pediatric neurosurgery', path: '/pediatric-neurosurgery' },
      { label: 'Epilepsy surgery', path: '/epilepsy-surgery' },
      { label: 'Book a video consultation', path: '/video-consultation' },
    ],
  },
};
