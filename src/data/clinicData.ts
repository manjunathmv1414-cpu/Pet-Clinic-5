import { CLINIC_IMAGES } from './images';

export const CLINIC_INFO = {
  name: 'Everwell Veterinary Clinic',
  shortName: 'Everwell Vet',
  tagline: 'Modern Veterinary Medicine & Preventive Pet Care',
  phone: '(503) 555-0194',
  phoneHref: 'tel:+15035550194',
  urgentPhone: '(503) 555-0199',
  urgentPhoneHref: 'tel:+15035550199',
  email: 'care@everwellvet.com',
  addressLine1: '742 NW Flanders Street, Suite 100',
  addressLine2: 'Portland, OR 97209',
  fullAddress: '742 NW Flanders Street, Suite 100, Portland, OR 97209',
  coordinates: { lat: 45.5256, lng: -122.6784 },
  hours: [
    { days: 'Monday – Friday', time: '08:00 AM – 07:00 PM' },
    { days: 'Saturday', time: '09:00 AM – 05:00 PM' },
    { days: 'Sunday', time: 'Urgent Triage by Phone · 10:00 AM – 04:00 PM' },
  ],
};

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface VeterinaryService {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  category: 'Primary & Preventive' | 'Diagnostics & Surgery' | 'Specialised Care' | 'Life-Stage Care';
  shortDescription: string;
  heroSummary: string;
  introduction: string;
  image: string;
  imageAlt: string;
  accent: 'electric' | 'coral' | 'mustard' | 'navy';
  whatItInvolves: string[];
  whenNeeded: string[];
  consultationProcess: { step: string; detail: string }[];
  facilitiesUsed: string[];
  faqs: ServiceFaq[];
}

export const VETERINARY_SERVICES: VeterinaryService[] = [
  {
    slug: 'general-veterinary-consultation',
    number: '01',
    title: 'General Veterinary Consultation',
    shortTitle: 'General Consultation',
    category: 'Primary & Preventive',
    shortDescription:
      'Unhurried nose-to-tail physical examinations with dedicated time to discuss symptoms, habits, and tailored medical guidance.',
    heroSummary:
      'Thorough 30-minute physical examinations designed around calm handling, clear clinical dialogue, and thoughtful next steps.',
    introduction:
      'A veterinary consultation is the foundation of lifelong health. At Everwell Veterinary Clinic, appointments are intentionally paced so your dog or cat can settle comfortably while our doctor evaluates cardiovascular, respiratory, musculoskeletal, ophthalmic, oral, and dermatological health without rushing.',
    image: CLINIC_IMAGES.heroVetExam,
    imageAlt: 'Veterinarian performing a gentle physical consultation with a golden retriever',
    accent: 'electric',
    whatItInvolves: [
      'Complete nose-to-tail physical assessment including weight, body condition scoring, heart and lung auscultation',
      'Ophthalmic, otoscopic, and oral cavity screening to catch early subtle discomfort',
      'Abdominal palpation, lymph node evaluation, and joint mobility check',
      'Written care summary and transparent discussion of findings, home monitoring, and options',
    ],
    whenNeeded: [
      'Changes in appetite, thirst, energy levels, or sleeping habits',
      'Coughing, sneezing, digestive upset, limping, or behavioural shifts',
      'Routine annual or semi-annual wellness baselines for healthy dogs and cats',
      'Seeking a second clinical opinion on an ongoing health concern',
    ],
    consultationProcess: [
      { step: 'Calm Check-In', detail: 'Separate canine and feline waiting zones reduce stress before entering your sunlit consultation room.' },
      { step: 'Detailed History', detail: 'Your doctor listens closely to home observations, nutrition, routine, and any subtle changes you noticed.' },
      { step: 'Gentle Examination', detail: 'Low-stress handling on warm non-slip exam surfaces or directly on your lap for anxious cats.' },
      { step: 'Clear Care Plan', detail: 'You leave with a straightforward written plan covering diagnostics, medication, or follow-up timing.' },
    ],
    facilitiesUsed: [
      'Sunlit low-stress consultation suites with non-slip warm exam tables',
      'Dedicated quiet feline-only examination room with calming pheromones',
      'Point-of-care digital otoscopy and ophthalmology instruments',
    ],
    faqs: [
      {
        question: 'How long is a standard veterinary consultation?',
        answer: 'We schedule 30 minutes for routine consultations and 45 minutes for new patients or complex medical discussions so every question is answered thoroughly.',
      },
      {
        question: 'Can my cat stay in their carrier until the doctor arrives?',
        answer: 'Yes. We encourage placing carriers on elevated benches in our quiet feline area and gently lifting the top lid during the exam so your cat stays secure.',
      },
    ],
  },
  {
    slug: 'preventive-healthcare',
    number: '02',
    title: 'Preventive Healthcare',
    shortTitle: 'Preventive Care',
    category: 'Primary & Preventive',
    shortDescription:
      'Proactive wellness roadmaps, baseline blood panels, and seasonal health checks built to catch quiet conditions early.',
    heroSummary:
      'Structured preventive medicine tailored to your pet’s breed, lifestyle, indoor/outdoor routine, and stage of life.',
    introduction:
      'Dogs and cats naturally mask subtle signs of illness until a condition is well established. Our preventive healthcare programme shifts veterinary care from reactive crisis management to calm, predictable monitoring—protecting organ health, dental comfort, and mobility year after year.',
    image: CLINIC_IMAGES.serviceCatPreventive,
    imageAlt: 'Veterinarian conducting a calm preventive health examination for a British Shorthair cat',
    accent: 'mustard',
    whatItInvolves: [
      'Annual and bi-annual wellness assessments with longitudinal health trend tracking',
      'Preventive baseline haematology, biochemistry, and urinalysis screening',
      'Lifestyle-matched vaccination, parasite, and weight management reviews',
      'Early mobility, cardiac, and metabolic risk evaluations tailored by breed',
    ],
    whenNeeded: [
      'Every 12 months for healthy adult dogs and cats to establish personal lab baselines',
      'Every 6 months for pets aged seven and older or those managing chronic conditions',
      'Before travel, boarding, or welcoming a new animal into your household',
    ],
    consultationProcess: [
      { step: 'Lifestyle Assessment', detail: 'We review diet, exercise, travel, local exposure risks, and household environment.' },
      { step: 'Preventive Screening', detail: 'Physical exam paired with gentle blood and urine collection when recommended.' },
      { step: 'Baseline Comparison', detail: 'Results are compared against your pet’s own previous normal values rather than broad averages alone.' },
      { step: '12-Month Calendar', detail: 'We map out upcoming reminders for vaccines, dental checks, and preventive screenings.' },
    ],
    facilitiesUsed: [
      'In-house haematology and clinical chemistry analysers',
      'Quiet sampling room for stress-minimised blood pressure and lab collection',
      'Digital medical record tracking for year-over-year trend visibility',
    ],
    faqs: [
      {
        question: 'Why run baseline blood work when my pet seems completely healthy?',
        answer: 'Knowing your pet’s healthy normal values makes even small early shifts in kidney, liver, or thyroid markers immediately recognisable years before outward symptoms appear.',
      },
      {
        question: 'How often should an indoor-only cat have a preventive visit?',
        answer: 'Indoor cats benefit greatly from annual exams because dental disease, weight gain, kidney changes, and heart murmurs develop quietly indoors too.',
      },
    ],
  },
  {
    slug: 'pet-vaccination',
    number: '03',
    title: 'Pet Vaccination',
    shortTitle: 'Pet Vaccination',
    category: 'Primary & Preventive',
    shortDescription:
      'Evidence-based core and lifestyle immunisation protocols with gentle administration and personalised schedules.',
    heroSummary:
      'Thoughtful, risk-assessed vaccination plans that protect against serious infectious diseases without unnecessary over-vaccination.',
    introduction:
      'Every vaccination appointment begins with a full physical exam to ensure your companion is healthy enough for immunisation. Rather than applying a rigid one-size-fits-all template, our doctors distinguish between essential core vaccines and optional lifestyle vaccines matched to your pet’s actual day-to-day exposures.',
    image: CLINIC_IMAGES.serviceWellnessPuppy,
    imageAlt: 'Healthy puppy being gently examined prior to vaccination at Everwell Veterinary Clinic',
    accent: 'electric',
    whatItInvolves: [
      'Pre-vaccination physical health check and temperature verification',
      'Core canine vaccines (DHPP, Rabies) and core feline vaccines (FVRCP, Rabies)',
      'Lifestyle-assessed vaccines such as Leptospirosis, Bordetella, Canine Influenza, or FeLV',
      'Digital vaccination certificates and gentle post-visit monitoring guidance',
    ],
    whenNeeded: [
      'Puppy and kitten initial vaccination series starting around 6–8 weeks of age',
      'Adult booster updates based on evidence-led immunity intervals',
      'Prior to dog parks, daycare, grooming, boarding, or regional travel',
    ],
    consultationProcess: [
      { step: 'Risk Profile Review', detail: 'We evaluate social contact, wildlife exposure, and local disease prevalence.' },
      { step: 'Physical Readiness Check', detail: 'A full wellness exam confirms your pet is fever-free and comfortable.' },
      { step: 'Low-Stress Administration', detail: 'Distraction techniques, ultra-fine needles, and gentle handling keep the moment brief and calm.' },
      { step: 'Digital Record & Follow-Up', detail: 'Updated certificates are emailed immediately along with signs to watch for at home.' },
    ],
    facilitiesUsed: [
      'Temperature-monitored medical vaccine cold-chain storage',
      'Dedicated low-stress consultation rooms stocked with pet-safe distraction treats',
    ],
    faqs: [
      {
        question: 'Can we space vaccines apart if my pet is small or sensitive?',
        answer: 'Yes. For small-breed dogs or pets with prior mild vaccine soreness, our doctors can gladly stagger appointments to keep your companion comfortable.',
      },
      {
        question: 'Do you provide official certificates for boarding or travel?',
        answer: 'Yes, signed digital and printed immunisation records are supplied right after your visit.',
      },
    ],
  },
  {
    slug: 'diagnostic-services',
    number: '04',
    title: 'Diagnostic Services',
    shortTitle: 'Diagnostics',
    category: 'Diagnostics & Surgery',
    shortDescription:
      'Digital radiography, bedside abdominal ultrasound, and rapid in-house laboratory panels for clear, timely answers.',
    heroSummary:
      'Modern veterinary imaging and laboratory diagnostics under one roof so treatment decisions rest on clear clinical evidence.',
    introduction:
      'When your pet is unwell, waiting days for basic answers creates unnecessary anxiety. Everwell Veterinary Clinic integrates digital X-ray imaging, veterinary ultrasonography, electrocardiography, and in-house blood and cytology analysers directly beside our consultation rooms.',
    image: CLINIC_IMAGES.serviceDiagnostics,
    imageAlt: 'Veterinarian reviewing a digital ultrasound scan beside a calm Australian Shepherd',
    accent: 'navy',
    whatItInvolves: [
      'Low-dose digital radiography (X-rays) for orthopaedic, thoracic, and abdominal evaluation',
      'Point-of-care and comprehensive abdominal and cardiac ultrasound examinations',
      'In-house CBC, serum chemistry, electrolytes, thyroid, urinalysis, and cytology',
      'Doppler and oscillometric blood pressure monitoring and ECG assessment',
    ],
    whenNeeded: [
      'Unexplained vomiting, weight loss, lethargy, or abdominal tenderness',
      'Evaluating heart murmurs, coughing, breathing changes, or sudden lameness',
      'Pre-anaesthetic organ safety checks before dental or surgical procedures',
      'Monitoring chronic kidney, endocrine, hepatic, or cardiac conditions',
    ],
    consultationProcess: [
      { step: 'Targeted Diagnostic Plan', detail: 'We explain exactly which test is recommended, why it helps, and provide a transparent cost estimate first.' },
      { step: 'Calm Sample & Imaging Capture', detail: 'Padded imaging troughs and gentle positioning help pets stay relaxed during scans.' },
      { step: 'Clear Visual Walkthrough', detail: 'Your doctor reviews radiographs, ultrasound findings, or lab markers alongside you in plain language.' },
      { step: 'Coordinated Treatment', detail: 'Immediate treatment initiation or specialist radiology review when advanced interpretation is helpful.' },
    ],
    facilitiesUsed: [
      'Dedicated digital radiography suite with cushioned positioning aids',
      'High-definition veterinary ultrasound suite with real-time image display',
      'On-site clinical pathology laboratory for same-visit results',
    ],
    faqs: [
      {
        question: 'Will my pet need sedation for an ultrasound or X-ray?',
        answer: 'Many calm pets complete ultrasound or routine X-rays awake with gentle positioning. If discomfort or anxiety makes positioning stressful, mild reversible sedation keeps the experience painless.',
      },
      {
        question: 'How soon do we receive laboratory results?',
        answer: 'In-house blood and urine panels are typically ready within 20 to 30 minutes; specialised reference-lab tests return within 2 to 4 business days.',
      },
    ],
  },
  {
    slug: 'veterinary-surgery',
    number: '05',
    title: 'Veterinary Surgery',
    shortTitle: 'Veterinary Surgery',
    category: 'Diagnostics & Surgery',
    shortDescription:
      'Soft-tissue procedures, spay/neuter care, mass removals, and continuous multi-parameter anaesthetic monitoring.',
    heroSummary:
      'Dedicated sterile operating theatre, individualised pain management, and attentive one-on-one recovery nursing.',
    introduction:
      'Entrusting your pet for surgery is one of the biggest acts of trust a pet parent makes. Led by Dr. Marcus Adebayo, VMD, our surgical protocol centres on safety before, during, and after every procedure—combining pre-surgical organ screening, tailored anaesthesia, active warming, and dedicated recovery supervision.',
    image: CLINIC_IMAGES.serviceSurgeryDental,
    imageAlt: 'Pristine modern veterinary surgical suite with overhead LED lamps and anaesthetic monitor',
    accent: 'coral',
    whatItInvolves: [
      'Routine spay and neuter procedures with multimodal pain control',
      'Soft-tissue surgery including mass excisions, biopsy, laceration repair, and abdominal procedures',
      'Pre-anaesthetic blood screening and individualised anaesthetic drug protocols',
      'Continuous monitoring of ECG, oxygen saturation, capnography, blood pressure, and body temperature',
    ],
    whenNeeded: [
      'Planned reproductive spay or neuter at the developmentally appropriate age',
      'Removal and histopathology assessment of new or changing skin and subcutaneous lumps',
      'Wound closure, abscess management, or soft-tissue foreign body removal',
    ],
    consultationProcess: [
      { step: 'Pre-Surgical Assessment', detail: 'Full physical exam, blood work review, and clear fasting instructions ahead of surgery day.' },
      { step: 'Morning Admission', detail: 'Dedicated nurse admission confirms every detail and walks you through our update call schedule.' },
      { step: 'Monitored Procedure', detail: 'Dedicated surgical doctor and veterinary nurse monitor vital parameters continuously from induction through wake-up.' },
      { step: 'Guided Home Recovery', detail: 'Written discharge instructions, pain medication, and complimentary suture-check follow-ups.' },
    ],
    facilitiesUsed: [
      'Positive-pressure sterile surgical theatre with dual LED shadowless lighting',
      'Modern isoflurane/sevoflurane anaesthetic delivery with multiparameter telemetry',
      'Warm, quiet post-operative recovery bays separated for dogs and cats',
    ],
    faqs: [
      {
        question: 'Will I receive an update once my pet wakes up from anaesthesia?',
        answer: 'Yes. Our surgical nurse calls or messages you as soon as your pet is awake, warm, and resting comfortably in recovery.',
      },
      {
        question: 'How is post-operative pain managed?',
        answer: 'We use layered multimodal pain relief—combining local nerve blocks where appropriate with safe post-operative oral medications tailored to your pet.',
      },
    ],
  },
  {
    slug: 'dental-care',
    number: '06',
    title: 'Dental Care',
    shortTitle: 'Dental Care',
    category: 'Diagnostics & Surgery',
    shortDescription:
      'Ultrasonic scaling, subgingival polishing, dental radiography, and gentle oral surgery to protect lifelong comfort.',
    heroSummary:
      'Comprehensive veterinary dentistry addressing hidden below-the-gumline disease, oral pain, and preventive home routines.',
    introduction:
      'Periodontal disease is one of the most common yet overlooked sources of chronic pain in dogs and cats. Because much of each tooth sits beneath the gumline, our dental care combines thorough visual charting with full-mouth dental X-rays, ultrasonic cleaning, polishing, and comfortable home-care coaching.',
    image: CLINIC_IMAGES.serviceSurgeryDental,
    imageAlt: 'Modern veterinary dental and surgical care suite at Everwell Veterinary Clinic',
    accent: 'electric',
    whatItInvolves: [
      'Complete oral health assessments and tooth-by-tooth periodontal charting',
      'Full-mouth digital dental radiographs to evaluate root and jawbone health',
      'Ultrasonic scaling above and below the gumline followed by enamel polishing',
      'Careful surgical extractions with local anaesthetic blocks when teeth are fractured or diseased',
    ],
    whenNeeded: [
      'Persistent bad breath, tartar build-up, or red inflamed gum margins',
      'Dropping food, chewing on one side, pawing at the mouth, or reluctance with crunchy kibble',
      'Routine professional cleanings recommended during annual wellness exams',
    ],
    consultationProcess: [
      { step: 'Oral Health Exam', detail: 'Awake oral evaluation grades tartar, gingivitis, and visible fractures.' },
      { step: 'Pre-Anaesthetic Safety', detail: 'Blood screening and tailored anaesthesia ensure safe, motionless dental work.' },
      { step: 'Radiographs & Cleaning', detail: 'Every tooth is radiographed, scaled, polished, and treated with pain-blocking care if needed.' },
      { step: 'Home Dental Coaching', detail: 'Practical guidance on pet-safe brushing, dental diets, and chews to keep teeth cleaner longer.' },
    ],
    facilitiesUsed: [
      'Dedicated high-speed veterinary dental delivery unit with ultrasonic scaler',
      'Digital intraoral dental radiography sensor',
      'Heated dental table with continuous anaesthetic monitoring',
    ],
    faqs: [
      {
        question: 'Why does veterinary dental cleaning require general anaesthesia?',
        answer: 'Anaesthesia allows painless cleaning beneath the gumline where periodontal disease starts, enables dental X-rays, and protects your pet’s airway from water and debris.',
      },
      {
        question: 'Will my pet still eat normally if an unhealthy tooth needs removal?',
        answer: 'Yes. Removing painful, infected teeth almost always brings rapid relief—most pets return to enthusiastic eating within days.',
      },
    ],
  },
  {
    slug: 'dermatology-and-skin-care',
    number: '07',
    title: 'Dermatology and Skin Care',
    shortTitle: 'Dermatology & Skin',
    category: 'Specialised Care',
    shortDescription:
      'Structured investigation and soothing relief for itching, ear infections, seasonal allergies, and sensitive coats.',
    heroSummary:
      'Systematic dermatological care that moves beyond temporary symptom masking to identify the underlying trigger.',
    introduction:
      'Constant scratching, paw licking, hot spots, and recurring ear infections disrupt comfort for both pets and families. We approach skin and ear disease methodically—combining in-house skin cytology, allergy investigation, diet trial guidance, and modern targeted itch-relief therapies.',
    image: CLINIC_IMAGES.aboutClinicCare,
    imageAlt: 'Veterinarian examining a cat coat and skin health alongside its owner',
    accent: 'mustard',
    whatItInvolves: [
      'In-house ear and skin cytology, skin scrapings, and fungal screening',
      'Environmental and food allergy workups with structured elimination diet support',
      'Chronic otitis (ear infection) video-otoscopic assessment and gentle ear care',
      'Targeted anti-itch therapies, medicated topical protocols, and skin-barrier nutrition',
    ],
    whenNeeded: [
      'Frequent paw chewing, face rubbing, head shaking, or dark ear debris',
      'Redness, flaking, hair thinning, recurring hot spots, or dull coat texture',
      'Seasonal itching flares in spring, summer, or autumn',
    ],
    consultationProcess: [
      { step: 'Pattern Mapping', detail: 'We chart seasonality, diet history, parasite control, and exact affected areas.' },
      { step: 'Microscopic Cytology', detail: 'Quick, painless swabs identify bacteria, yeast, or mites during the same appointment.' },
      { step: 'Targeted Relief', detail: 'Immediate comfort medications paired with root-cause management.' },
      { step: 'Long-Term Flare Prevention', detail: 'Maintenance skin barrier care to keep flare-ups rare and manageable.' },
    ],
    facilitiesUsed: [
      'In-house high-resolution clinical microscopy station',
      'Digital otoscope for clear ear canal visualisation',
    ],
    faqs: [
      {
        question: 'Why do ear infections keep returning in my dog?',
        answer: 'Recurring ear infections are frequently driven by underlying allergies, ear canal anatomy, or moisture retention. Treating both the infection and the root trigger stops the cycle.',
      },
    ],
  },
  {
    slug: 'pet-nutrition-and-wellness',
    number: '08',
    title: 'Pet Nutrition and Wellness',
    shortTitle: 'Nutrition & Wellness',
    category: 'Specialised Care',
    shortDescription:
      'Practical calorie planning, therapeutic diets, weight guidance, and life-stage nutrition backed by veterinary science.',
    heroSummary:
      'Clear, judgement-free nutritional guidance to support healthy weight, digestive balance, coat sheen, and organ longevity.',
    introduction:
      'Navigating pet food marketing can feel overwhelming. Our nutrition consultations translate evidence-based veterinary nutrition into clear, practical daily feeding plans—whether your puppy is growing rapidly, your cat needs urinary or kidney support, or your adult dog needs gradual, comfortable weight loss.',
    image: CLINIC_IMAGES.heroVetExam,
    imageAlt: 'Veterinarian discussing wellness and nutrition care with a happy golden retriever',
    accent: 'electric',
    whatItInvolves: [
      'Body condition and muscle condition scoring with healthy target weight ranges',
      'Daily caloric calculations including treats and enrichment chews',
      'Therapeutic dietary planning for renal, gastrointestinal, urinary, or allergic sensitivities',
      'Safe diet transition guidance for puppies, kittens, active dogs, and seniors',
    ],
    whenNeeded: [
      'Gradual weight gain, picky eating, or recurring soft stools',
      'Managing diagnosed kidney, liver, bladder, or food-sensitivity conditions',
      'Choosing balanced growth nutrition for large-breed puppies or indoor cats',
    ],
    consultationProcess: [
      { step: 'Diet Audit', detail: 'Review current food, portion measuring method, treats, and supplements.' },
      { step: 'Body & Muscle Score', detail: 'Hands-on evaluation determines ideal lean weight and calorie needs.' },
      { step: 'Personalised Feeding Plan', detail: 'Clear gram/cup portions and balanced food options matched to your budget and routine.' },
      { step: 'Progress Check-Ins', detail: 'Complimentary nurse weigh-ins to track gentle, sustainable progress.' },
    ],
    facilitiesUsed: [
      'Precision digital walk-on and feline infant scales',
      'Curated therapeutic veterinary nutrition pharmacy',
    ],
    faqs: [
      {
        question: 'Should I bring my pet’s current food bag or ingredient label?',
        answer: 'Yes—a quick photo of the brand, recipe name, and calorie panel helps your doctor calculate exact daily energy intake.',
      },
    ],
  },
  {
    slug: 'emergency-veterinary-care',
    number: '09',
    title: 'Emergency Veterinary Care',
    shortTitle: 'Urgent & Emergency',
    category: 'Specialised Care',
    shortDescription:
      'Same-day urgent triage, stabilisation, pain management, and coordinated transfer when round-the-clock ICU care is required.',
    heroSummary:
      'Prompt same-day urgent care during clinic hours for sudden injuries, toxin ingestion, acute pain, and sudden illness.',
    introduction:
      'Unexpected injuries and sudden symptoms require calm, decisive medical care. We reserve dedicated urgent slots every day so our established and local community pets can be triaged promptly for wounds, allergic reactions, sudden digestive distress, toxin exposure, or acute pain—with seamless referral coordination to partner 24-hour intensive care hospitals if overnight hospitalisation is needed.',
    image: CLINIC_IMAGES.serviceDiagnostics,
    imageAlt: 'Veterinary team providing calm diagnostic monitoring during an urgent visit',
    accent: 'coral',
    whatItInvolves: [
      'Immediate nurse and doctor triage upon arrival or advance phone alert',
      'IV fluid therapy, oxygen supplementation, wound stabilisation, and acute pain relief',
      'Rapid point-of-care blood work, ultrasound triage, and digital X-rays',
      'Direct clinical handover to 24-hour emergency ICU partners if overnight care is indicated',
    ],
    whenNeeded: [
      'Suspected ingestion of chocolate, grapes, medications, lilies, or household toxins',
      'Sudden lameness, lacerations, bite wounds, eye squinting, or facial swelling',
      'Repeated vomiting, severe diarrhoea, straining to urinate, or sudden collapse',
    ],
    consultationProcess: [
      { step: 'Call Ahead Triage', detail: 'Calling our urgent line lets our medical team prepare oxygen, fluids, or a quiet room before you arrive.' },
      { step: 'Rapid Stabilisation', detail: 'Immediate assessment of breathing, circulation, temperature, and pain level.' },
      { step: 'Focused Diagnostics', detail: 'Targeted rapid testing pinpoints what is happening quickly.' },
      { step: 'Transparent Next Steps', detail: 'Clear treatment plan for day hospital care, home recovery, or warm ICU transfer.' },
    ],
    facilitiesUsed: [
      'Dedicated urgent treatment bay with oxygen support and IV infusion pumps',
      'Point-of-care ultrasound and digital X-ray for rapid internal screening',
      'Warm monitored day-hospitalisation suites',
    ],
    faqs: [
      {
        question: 'Should I call before coming in for an urgent issue?',
        answer: 'Calling ahead on (503) 555-0199 helps us prepare immediately and advise on safe transport—or direct you straight to a 24-hour emergency hospital if life-threatening overnight care is needed.',
      },
    ],
  },
  {
    slug: 'senior-pet-care',
    number: '10',
    title: 'Senior Pet Care',
    shortTitle: 'Senior Pet Care',
    category: 'Life-Stage Care',
    shortDescription:
      'Compassionate mobility support, semi-annual organ screening, blood pressure checks, and comfort-first ageing care.',
    heroSummary:
      'Thoughtful geriatric medicine focused on preserving comfort, joint mobility, cognitive clarity, and joyful daily routines.',
    introduction:
      'Age is not a disease—it is a chapter that deserves attentive, proactive care. Because senior dogs and cats change more quickly over six-month periods, our senior wellness programme monitors kidney, thyroid, heart, blood pressure, dental, and joint health closely so stiffness and subtle discomfort are eased early.',
    image: CLINIC_IMAGES.ctaVetCompanion,
    imageAlt: 'Caring veterinarian greeting a mature dog and owner warmly in the clinic atrium',
    accent: 'mustard',
    whatItInvolves: [
      'Bi-annual senior physical exams with detailed orthopaedic and mobility assessment',
      'Comprehensive senior blood chemistry, thyroid testing, urinalysis, and blood pressure checks',
      'Personalised osteoarthritis and chronic pain management plans',
      'Cognitive health guidance, home-environment adjustments, and quality-of-life support',
    ],
    whenNeeded: [
      'Dogs aged 7+ (or 5+ for giant breeds) and cats aged 8+ for routine bi-annual monitoring',
      'Stiffness rising after naps, reluctance on stairs, or cats jumping less often',
      'Increased thirst, night-time restlessness, weight loss, or sensory changes',
    ],
    consultationProcess: [
      { step: 'Comfort-First Exam', detail: 'Floor-level padded exam mats allow stiff senior dogs to stay comfortable without lifting.' },
      { step: 'Comprehensive Organ Screen', detail: 'Blood pressure, lab work, and joint assessment uncover silent age-related changes.' },
      { step: 'Mobility & Comfort Plan', detail: 'Tailored nutrition, joint supplements, physical adjustments, and safe pain therapies.' },
      { step: 'Ongoing Partnership', detail: 'Regular check-ins keep you supported as your companion’s needs evolve.' },
    ],
    facilitiesUsed: [
      'Floor-level orthopaedic exam mats for large and arthritic dogs',
      'Quiet feline blood pressure monitoring station',
      'In-house senior diagnostic laboratory',
    ],
    faqs: [
      {
        question: 'How can I tell if my older cat is experiencing arthritis?',
        answer: 'Cats rarely limp clearly; instead they stop jumping onto favourite windowsills, groom less thoroughly along their lower back, or hesitate stepping into high-sided litter boxes.',
      },
    ],
  },
  {
    slug: 'parasite-prevention',
    number: '11',
    title: 'Parasite Prevention',
    shortTitle: 'Parasite Prevention',
    category: 'Primary & Preventive',
    shortDescription:
      'Year-round protection against fleas, ticks, heartworm, and intestinal parasites matched to local regional risks.',
    heroSummary:
      'Safe, reliable internal and external parasite prevention protecting both your pet and the humans they share a home with.',
    introduction:
      'Fleas, ticks, heartworm, and intestinal parasites remain active far beyond warm summer months—and several intestinal parasites are zoonotic, meaning they can affect family members too. We match safe, modern preventives to your pet’s species, weight, skin sensitivity, and outdoor adventures.',
    image: CLINIC_IMAGES.serviceCatPreventive,
    imageAlt: 'Calm cat receiving a preventive coat and wellness check',
    accent: 'electric',
    whatItInvolves: [
      'Year-round flea, tick, and heartworm preventive planning for dogs and cats',
      'Annual faecal parasite screening and heartworm antigen testing',
      'Safe household-wide protocols when treating active flea or intestinal parasite exposures',
      'Guidance for hiking, wooded trails, dog parks, and multi-pet homes',
    ],
    whenNeeded: [
      'Year-round monthly or quarterly protection for all dogs and indoor/outdoor cats',
      'New puppies and kittens needing early deworming schedules',
      'After travel, boarding, or noticing scratching or digestive changes',
    ],
    consultationProcess: [
      { step: 'Exposure Review', detail: 'Assess backyard wildlife, trail walks, bathing frequency, and household pets.' },
      { step: 'Baseline Screening', detail: 'Routine faecal and heartworm tests verify current parasite-free status.' },
      { step: 'Matched Preventive', detail: 'Select chewable or topical options that fit your pet’s preference safely.' },
      { step: 'Easy Refills', detail: 'Convenient reminder schedule so doses are never missed.' },
    ],
    facilitiesUsed: [
      'In-house parasitology microscopy and rapid heartworm screening',
      'Full veterinary preventive pharmacy with verified manufacturer storage',
    ],
    faqs: [
      {
        question: 'Do strictly indoor cats still need parasite prevention?',
        answer: 'Yes—mosquitoes carrying heartworm and fleas hitchhiking on shoes or other pets easily enter indoor homes, making gentle year-round protection wise.',
      },
    ],
  },
  {
    slug: 'puppy-and-kitten-healthcare',
    number: '12',
    title: 'Puppy and Kitten Healthcare',
    shortTitle: 'Puppy & Kitten Care',
    category: 'Life-Stage Care',
    shortDescription:
      'Welcoming first-year care covering growth tracking, vaccines, microchipping, socialisation, and new-parent guidance.',
    heroSummary:
      'Setting up joyful, confident veterinary visits from day one with structured first-year medical milestones and practical coaching.',
    introduction:
      'Bringing home a new puppy or kitten is thrilling—and full of questions. Our first-year visits are designed to be positive, gentle experiences filled with treats and patience so your young pet grows up viewing the veterinary clinic as a safe, friendly place, while you receive clear guidance at every milestone.',
    image: CLINIC_IMAGES.serviceWellnessPuppy,
    imageAlt: 'Cavalier King Charles Spaniel puppy enjoying a gentle first checkup',
    accent: 'mustard',
    whatItInvolves: [
      'Comprehensive congenital health screening (heart, palate, umbilicus, hips, eyes, ears)',
      'Structured puppy and kitten immunisation and early deworming series',
      'Microchipping, nutrition pacing, parasite prevention, and spay/neuter timing discussions',
      'Fear-free handling, house-training, litter setup, and early socialisation tips',
    ],
    whenNeeded: [
      'Within the first week of bringing your new puppy or kitten home',
      'At 8, 12, and 16 weeks for core immunisations and growth checks',
      'Around 6 months for adolescent dental eruption and spay/neuter planning',
    ],
    consultationProcess: [
      { step: 'Positive First Impression', detail: 'Slow greetings, gentle praise, and tasty rewards create lifelong clinic confidence.' },
      { step: 'Full Developmental Check', detail: 'Thorough physical screening ensures healthy early growth.' },
      { step: 'New-Parent Q&A', detail: 'Plenty of unhurried time for questions on feeding, teething, sleep, and training.' },
      { step: 'First-Year Roadmap', detail: 'You leave with a printed milestone guide covering every upcoming month.' },
    ],
    facilitiesUsed: [
      'Sanitised low-traffic consultation rooms safe for young unvaccinated pets',
      'Precision puppy and kitten growth scales',
    ],
    faqs: [
      {
        question: 'When can my puppy safely walk in public parks?',
        answer: 'Your doctor will map safe low-risk socialisation activities immediately and advise when full outdoor park exposure is safe—typically 1–2 weeks after the final core puppy booster.',
      },
    ],
  },
];

export interface VeterinaryDoctor {
  slug: string;
  name: string;
  credentials: string;
  designation: string;
  specialisation: string;
  experience: string;
  education: string;
  image: string;
  shortBio: string;
  fullBio: string[];
  areasOfExpertise: string[];
  clinicalPhilosophy: string;
  languages: string[];
  availability: string;
}

export const VETERINARY_DOCTORS: VeterinaryDoctor[] = [
  {
    slug: 'dr-hannah-lindstrom',
    name: 'Dr. Hannah Lindstrom',
    credentials: 'DVM',
    designation: 'Chief Veterinary Officer & Lead Clinician',
    specialisation: 'Preventive Medicine & Companion Internal Care',
    experience: '12 years clinical practice',
    education: 'Doctor of Veterinary Medicine, Oregon State University',
    image: CLINIC_IMAGES.doctorLindstrom,
    shortBio:
      'Dedicated to calm, unhurried diagnostics and long-term preventive partnerships with multi-pet families across Portland.',
    fullBio: [
      'Dr. Hannah Lindstrom founded Everwell Veterinary Clinic with a simple conviction: exceptional clinical medicine and warm, low-stress animal handling belong in the same room. Over twelve years in small-animal clinical practice, she has focused on preventive longevity planning, complex internal medicine workups, and mentoring collaborative veterinary teams.',
      'Pet parents appreciate Dr. Lindstrom’s transparent, unhurried communication style—taking the time to walk through blood work, imaging, and practical home-care steps so families feel informed and confident at every turn.',
    ],
    areasOfExpertise: [
      'Comprehensive Preventive Wellness & Longevity Planning',
      'Canine & Feline Internal Medicine',
      'Abdominal & Point-of-Care Ultrasonography',
      'Senior Pet Comfort & Chronic Disease Management',
    ],
    clinicalPhilosophy:
      'Listening carefully to the person who lives with the pet every day is often our strongest diagnostic instrument.',
    languages: ['English', 'Swedish'],
    availability: 'Monday, Tuesday, Thursday, Friday',
  },
  {
    slug: 'dr-marcus-adebayo',
    name: 'Dr. Marcus Adebayo',
    credentials: 'VMD',
    designation: 'Senior Veterinary Surgeon',
    specialisation: 'Soft-Tissue Surgery & Acute Care',
    experience: '14 years clinical practice',
    education: 'Veterinariae Medicinae Doctoris, University of Pennsylvania',
    image: CLINIC_IMAGES.doctorAdebayo,
    shortBio:
      'Leads Everwell’s surgical suite with rigorous anaesthetic safety standards, multimodal pain control, and gentle recovery care.',
    fullBio: [
      'Dr. Marcus Adebayo brings fourteen years of surgical and urgent-care experience to Everwell Veterinary Clinic. After completing his VMD at the University of Pennsylvania and a rotating small-animal surgical internship, he dedicated his career to refining minimally traumatic soft-tissue procedures and structured anaesthetic safety.',
      'Known for his calm presence during stressful moments, Dr. Adebayo works closely with pet parents before and after every procedure—ensuring every family understands recovery milestones and pain management clearly.',
    ],
    areasOfExpertise: [
      'Soft-Tissue & Abdominal Surgery',
      'Surgical Oncology Mass Removals & Reconstruction',
      'Multimodal Anaesthesia & Peri-Operative Pain Relief',
      'Urgent Wound Management & Acute Stabilisation',
    ],
    clinicalPhilosophy:
      'Precision in the operating room starts with calm preparation before surgery and attentive nursing long after wake-up.',
    languages: ['English'],
    availability: 'Monday, Wednesday, Thursday, Saturday',
  },
  {
    slug: 'dr-priya-sharma',
    name: 'Dr. Priya Sharma',
    credentials: 'DVM',
    designation: 'Internal Medicine & Feline Care Veterinarian',
    specialisation: 'Feline Medicine, Endocrinology & Dermatology',
    experience: '9 years clinical practice',
    education: 'Doctor of Veterinary Medicine, UC Davis School of Veterinary Medicine',
    image: CLINIC_IMAGES.doctorSharma,
    shortBio:
      'Champions quiet, feline-friendly clinical environments while specialising in endocrine disorders, renal care, and chronic skin allergies.',
    fullBio: [
      'Dr. Priya Sharma graduated from the UC Davis School of Veterinary Medicine and has spent nine years focusing on the subtle clinical nuances of feline healthcare, dermatology, and chronic endocrine conditions such as thyroid disease and diabetes.',
      'She designed Everwell’s dedicated feline consultation protocols—from sound-dampened rooms and warm towels to pheromone-diffused benches—helping even the most cautious cats experience calm, thorough examinations.',
    ],
    areasOfExpertise: [
      'Feline-Friendly Preventive & Internal Medicine',
      'Chronic Skin Allergies & Veterinary Dermatology',
      'Feline Renal, Thyroid & Diabetic Care',
      'Clinical Nutrition & Therapeutic Diet Formulation',
    ],
    clinicalPhilosophy:
      'When we slow down and respect a cat’s body language, we earn cooperation—and far clearer clinical insight.',
    languages: ['English', 'Hindi'],
    availability: 'Tuesday, Wednesday, Friday, Saturday',
  },
  {
    slug: 'dr-alejandro-vargas',
    name: 'Dr. Alejandro Vargas',
    credentials: 'DVM',
    designation: 'Veterinary Dentistry & Preventive Care Lead',
    specialisation: 'Veterinary Dentistry, Oral Surgery & Puppy/Kitten Care',
    experience: '10 years clinical practice',
    education: 'Doctor of Veterinary Medicine, Colorado State University',
    image: CLINIC_IMAGES.doctorVargas,
    shortBio:
      'Focuses on pain-free oral health, full-mouth dental radiography, and positive first-year care for new puppies and kittens.',
    fullBio: [
      'Dr. Alejandro Vargas earned his DVM from Colorado State University and pursued extensive continuing education in veterinary dentistry, intraoral radiography, and regional dental nerve blocks. Over ten years of practice, he has helped thousands of dogs and cats rediscover pain-free eating and playful energy through thorough oral care.',
      'Alongside dentistry, Dr. Vargas loves welcoming first-time pet parents—guiding puppies and kittens through upbeat, fear-free early appointments.',
    ],
    areasOfExpertise: [
      'Comprehensive Veterinary Dentistry & Dental Radiography',
      'Periodontal Care & Gentle Oral Surgery',
      'Puppy & Kitten Developmental Healthcare',
      'Parasite Prevention & Lifestyle Immunisation',
    ],
    clinicalPhilosophy:
      'Relieving hidden dental discomfort is one of the most joyful transformations in veterinary medicine—families immediately see their pet’s spark return.',
    languages: ['English', 'Spanish'],
    availability: 'Monday, Tuesday, Wednesday, Friday',
  },
];

export interface FacilityItem {
  id: string;
  title: string;
  category: 'Reception' | 'Consultation' | 'Diagnostics' | 'Surgery & Dental' | 'Recovery';
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  aspect: 'wide' | 'standard' | 'tall';
}

export const FACILITY_ITEMS: FacilityItem[] = [
  {
    id: 'sunlit-reception',
    title: 'Sunlit Reception & Separated Waiting Alcoves',
    category: 'Reception',
    description:
      'Curved white-oak reception desk paired with acoustically softened seating nooks that keep dogs and cats comfortably separated upon arrival.',
    highlights: ['Dedicated feline-quiet alcove', 'Easy walk-in digital scale', 'Natural daylight architecture'],
    image: CLINIC_IMAGES.facilityReception,
    imageAlt: 'Bright boutique veterinary hospital reception lobby with curved oak desk and navy seating',
    aspect: 'wide',
  },
  {
    id: 'canine-consultation-suite',
    title: 'Low-Stress Canine Consultation Suite',
    category: 'Consultation',
    description:
      'Spacious examination suites with non-slip warm stone tables, floor-level padded mats for large seniors, and direct access to clinical instruments.',
    highlights: ['Non-slip warm exam surfaces', 'Unhurried 30-minute windows', 'Natural exterior views'],
    image: CLINIC_IMAGES.heroVetExam,
    imageAlt: 'Veterinarian examining a golden retriever inside a sunlit consultation room',
    aspect: 'standard',
  },
  {
    id: 'feline-consultation-room',
    title: 'Quiet Feline-Friendly Examination Room',
    category: 'Consultation',
    description:
      'Positioned away from canine traffic with elevated carrier shelves, soft knitted blankets, and gentle calming diffusion for nervous cats.',
    highlights: ['Zero canine scent traffic', 'Soft textured exam blankets', 'Quiet acoustic insulation'],
    image: CLINIC_IMAGES.serviceCatPreventive,
    imageAlt: 'Serene British Shorthair cat resting comfortably on a knitted blanket in a feline consultation room',
    aspect: 'standard',
  },
  {
    id: 'diagnostic-imaging-suite',
    title: 'Digital Ultrasound & Diagnostic Imaging Suite',
    category: 'Diagnostics',
    description:
      'High-resolution veterinary ultrasound and low-dose digital radiography designed for clear internal visualization with minimal restraint.',
    highlights: ['Real-time digital ultrasound', 'Low-dose X-ray imaging', 'Same-visit in-house pathology lab'],
    image: CLINIC_IMAGES.serviceDiagnostics,
    imageAlt: 'Veterinarian performing a gentle ultrasound examination on an Australian Shepherd',
    aspect: 'standard',
  },
  {
    id: 'surgical-dental-theatre',
    title: 'Sterile Surgical & Dental Care Theatre',
    category: 'Surgery & Dental',
    description:
      'Positive-pressure operating room equipped with dual overhead LED lights, multiparameter anaesthetic telemetry, and high-speed dental imaging.',
    highlights: ['Multiparameter patient monitoring', 'Digital dental X-ray sensor', 'Active thermal patient warming'],
    image: CLINIC_IMAGES.serviceSurgeryDental,
    imageAlt: 'Immaculate modern veterinary surgical and dental suite with monitoring equipment',
    aspect: 'standard',
  },
  {
    id: 'family-consultation-lounge',
    title: 'Family Care & Discussion Suite',
    category: 'Recovery',
    description:
      'Warm, private consultation nook where owners can stay close to their companions during checkups, care-plan reviews, and gentle follow-ups.',
    highlights: ['Comfortable owner seating', 'Calm private consultations', 'Gentle post-visit recovery space'],
    image: CLINIC_IMAGES.aboutClinicCare,
    imageAlt: 'Pet owner holding her ginger cat while the veterinarian listens with a stethoscope',
    aspect: 'standard',
  },
  {
    id: 'puppy-kitten-welcome-room',
    title: 'Sanitised First-Year Wellness Suite',
    category: 'Consultation',
    description:
      'Freshly disinfected consultation space reserved for young puppies and kittens completing their early immunisation milestones safely.',
    highlights: ['Strict puppy/kitten biosecurity', 'Precision infant growth scales', 'Positive reinforcement setup'],
    image: CLINIC_IMAGES.serviceWellnessPuppy,
    imageAlt: 'Puppy sitting comfortably on a clean linen exam mat during a gentle paw check',
    aspect: 'standard',
  },
  {
    id: 'garden-atrium-entry',
    title: 'Daylit Atrium & Calm Discharge Courtyard',
    category: 'Recovery',
    description:
      'An airy glass-lined atrium and sheltered courtyard path allowing energetic or recovering dogs a calm transition between car and clinic.',
    highlights: ['Step-free accessible entry', 'Calm outdoor decompression zone', 'Direct private parking access'],
    image: CLINIC_IMAGES.ctaVetCompanion,
    imageAlt: 'Veterinarian greeting a Border Collie and owner inside the sunlit glass hospital atrium',
    aspect: 'wide',
  },
];

export const HEALTHCARE_JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Book an Appointment',
    summary: 'Choose your preferred service, doctor, and time online or by phone in under two minutes.',
    detail:
      'Tell us a little about your dog or cat and the reason for your visit so our clinical team can prepare the right room and review any prior medical notes in advance.',
  },
  {
    step: '02',
    title: 'Meet the Veterinary Doctor',
    summary: 'Arrive to a calm welcome and settle directly into a sunlit, low-stress consultation suite.',
    detail:
      'Your doctor takes time to let your companion sniff, relax, and feel secure while listening closely to everything you have observed at home.',
  },
  {
    step: '03',
    title: 'Get Your Pet Examined',
    summary: 'A thorough nose-to-tail clinical assessment supported by in-house diagnostics when needed.',
    detail:
      'From heart and dental checks to gentle ultrasound or blood testing, every step is explained openly before it happens so there are no surprises.',
  },
  {
    step: '04',
    title: 'Discuss the Recommended Care Plan',
    summary: 'Receive plain-language clinical explanations, clear options, and transparent pricing.',
    detail:
      'We outline preventive or treatment pathways together, send home clear written instructions, and demonstrate any medications or home care steps.',
  },
  {
    step: '05',
    title: "Follow Up on Your Pet's Health",
    summary: 'Ongoing check-ins, lab review calls, and preventive reminders keep care connected.',
    detail:
      'Our team checks in after procedures or new treatments and tracks year-over-year baselines so your pet’s care stays consistent across every life stage.',
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  parentName: string;
  petDetails: string;
  visitContext: string;
  image: string;
  imageAlt: string;
}

export const PET_PARENT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'claire-milo',
    quote:
      'Our cat Milo used to tremble before every vet visit. Dr. Sharma examined him calmly on a warm blanket in the quiet feline room, walked us through his kidney panel line by line, and Milo actually purred before we left.',
    parentName: 'Claire Bennett',
    petDetails: 'Pet parent to Milo (9-year-old Ginger Tabby)',
    visitContext: 'Preventive Senior Feline Consultation · Verified Client',
    image: CLINIC_IMAGES.aboutClinicCare,
    imageAlt: 'Ginger tabby cat being gently examined with its owner smiling nearby',
  },
  {
    id: 'david-baxter',
    quote:
      'When Baxter needed an abdominal ultrasound and follow-up mass removal, Dr. Lindstrom and Dr. Adebayo explained every scan frame clearly and called the moment he woke up from surgery. We felt genuinely supported from intake to suture removal.',
    parentName: 'David & Naomi Chen',
    petDetails: 'Pet parents to Baxter (6-year-old Golden Retriever)',
    visitContext: 'Diagnostics & Soft-Tissue Surgery · Verified Client',
    image: CLINIC_IMAGES.heroVetExam,
    imageAlt: 'Golden retriever happily offering a paw to his veterinarian during a checkup',
  },
  {
    id: 'sofia-pippa',
    quote:
      'As first-time puppy parents, we arrived with a notebook full of questions. Dr. Vargas never made us feel rushed—he mapped out Pippa’s entire vaccination, dental, and nutrition schedule and turned her first visits into her favourite outing.',
    parentName: 'Sofia Alvarez',
    petDetails: 'Pet parent to Pippa (5-month-old Cavalier King Charles Spaniel)',
    visitContext: 'Puppy First-Year Wellness Programme · Verified Client',
    image: CLINIC_IMAGES.serviceWellnessPuppy,
    imageAlt: 'Cavalier King Charles Spaniel puppy enjoying a gentle checkup',
  },
  {
    id: 'graham-finn',
    quote:
      'Finn’s stiff morning walks had us worried he was simply slowing down for good. After a thorough senior joint exam and tailored mobility plan, he is back to trotting happily down the trail beside us every morning.',
    parentName: 'Graham Whitaker',
    petDetails: 'Pet parent to Finn (10-year-old Border Collie)',
    visitContext: 'Senior Mobility & Wellness Plan · Verified Client',
    image: CLINIC_IMAGES.ctaVetCompanion,
    imageAlt: 'Happy Border Collie greeting his veterinarian alongside his owner',
  },
];

export type BlogCategory =
  | 'Dog Health'
  | 'Cat Health'
  | 'Pet Nutrition'
  | 'Preventive Healthcare'
  | 'Vaccination'
  | 'Pet Behaviour'
  | 'Puppy and Kitten Care'
  | 'Senior Pet Care';

export const BLOG_CATEGORIES: BlogCategory[] = [
  'Dog Health',
  'Cat Health',
  'Pet Nutrition',
  'Preventive Healthcare',
  'Vaccination',
  'Pet Behaviour',
  'Puppy and Kitten Care',
  'Senior Pet Care',
];

export interface BlogArticle {
  slug: string;
  title: string;
  category: BlogCategory;
  excerpt: string;
  authorSlug: string;
  authorName: string;
  authorRole: string;
  publishedDate: string;
  readTime: string;
  featured?: boolean;
  image: string;
  imageAlt: string;
  sections: { heading: string; paragraphs: string[] }[];
  keyTakeaways: string[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'annual-preventive-blood-work-baseline-guide',
    title: 'Why Annual Baseline Blood Work Changes How Early We Catch Quiet Illness',
    category: 'Preventive Healthcare',
    excerpt:
      'Normal laboratory reference ranges are built from thousands of different pets. Tracking your own companion’s personal baseline reveals subtle organ shifts years earlier.',
    authorSlug: 'dr-hannah-lindstrom',
    authorName: 'Dr. Hannah Lindstrom, DVM',
    authorRole: 'Chief Veterinary Officer',
    publishedDate: 'November 12, 2026',
    readTime: '5 min read',
    featured: true,
    image: CLINIC_IMAGES.serviceDiagnostics,
    imageAlt: 'Veterinarian performing a preventive diagnostic evaluation with an Australian Shepherd',
    sections: [
      {
        heading: 'Why “Normal” Reference Ranges Only Tell Half the Story',
        paragraphs: [
          'When pet parents review a blood chemistry report, every marker appears beside a broad healthy reference interval. Those intervals are useful, yet an individual dog or cat typically sits consistently within a much narrower personal zone.',
          'If a cat’s kidney creatinine marker always measures 1.0 mg/dL at ages three, four, and five, then rises to 1.6 mg/dL at age six, that number may still sit inside the laboratory’s general reference box—yet for that individual cat it signals a meaningful early trend worth supporting immediately.',
        ],
      },
      {
        heading: 'What Preventive Panels Check Beyond Routine Exams',
        paragraphs: [
          'A thorough physical exam evaluates heart sounds, dental margins, lymph nodes, coat quality, and joint comfort, while baseline laboratory work looks beneath the surface at red and white blood cells, hydration, liver enzymes, kidney filtration, blood glucose, and urine concentration.',
          'Catching early renal changes, subtle thyroid shifts, or elevated liver enzymes before a pet stops eating gives families gentler, more effective dietary and medical options.',
        ],
      },
      {
        heading: 'Making Lab Visits Calm and Stress-Free',
        paragraphs: [
          'Modern veterinary analysers require only a very small blood sample. Pairing blood collection with a routine annual wellness check—using calm handling and warm exam surfaces—keeps the visit brief and reassuring.',
        ],
      },
    ],
    keyTakeaways: [
      'Start personal baseline blood and urine panels in healthy adulthood (around ages 2–3).',
      'Compare each year’s values against your pet’s previous history, not only population averages.',
      'Increase screening to every 6 months once dogs reach age 7 and cats reach age 8.',
    ],
  },
  {
    slug: 'recognising-subtle-pain-in-senior-cats',
    title: 'Seven Quiet Ways Older Cats Signal Joint Discomfort at Home',
    category: 'Cat Health',
    excerpt:
      'Cats rarely limp dramatically when joints ache. Learning to read small shifts in jumping, grooming, and litter habits unlocks comfortable ageing.',
    authorSlug: 'dr-priya-sharma',
    authorName: 'Dr. Priya Sharma, DVM',
    authorRole: 'Internal Medicine & Feline Care Veterinarian',
    publishedDate: 'November 5, 2026',
    readTime: '4 min read',
    image: CLINIC_IMAGES.serviceCatPreventive,
    imageAlt: 'Calm British Shorthair cat resting comfortably on a consultation blanket',
    sections: [
      {
        heading: 'Why Cats Hide Orthopaedic Discomfort So Effectively',
        paragraphs: [
          'Instinctively, cats conceal physical vulnerability. Rather than limping across the hallway, an arthritic cat quietly redesigns her daily routine—choosing lower chairs, breaking tall jumps into two-step climbs, or sleeping longer in warm corners.',
        ],
      },
      {
        heading: 'Home Clues Worth Sharing with Your Veterinarian',
        paragraphs: [
          'Watch for hesitation before leaping onto beds, matted fur along the lower spine where twisting to groom feels stiff, stepping over the edge of a high-sided litter tray awkwardly, or mild irritability when lifted around the hips.',
          'Short 10-second smartphone videos of your cat walking or climbing stairs at home are remarkably helpful during a consultation, since adrenaline at the clinic often masks stiffness.',
        ],
      },
    ],
    keyTakeaways: [
      'Hesitation before jumping and reduced lower-back grooming are top early signs of feline joint stiffness.',
      'Low-entry litter boxes and soft steps to favourite windowsills improve daily comfort immediately.',
      'Modern veterinary pain plans are gentle, well-tolerated, and tailored to feline kidney safety.',
    ],
  },
  {
    slug: 'first-90-days-puppy-kitten-health-roadmap',
    title: 'Your First 90 Days: A Calm Health Roadmap for New Puppies and Kittens',
    category: 'Puppy and Kitten Care',
    excerpt:
      'From initial wellness checks and vaccination timing to gentle socialisation and tooth-brushing practice, here is what truly matters in the first three months.',
    authorSlug: 'dr-alejandro-vargas',
    authorName: 'Dr. Alejandro Vargas, DVM',
    authorRole: 'Dentistry & Preventive Care Lead',
    publishedDate: 'October 28, 2026',
    readTime: '6 min read',
    image: CLINIC_IMAGES.serviceWellnessPuppy,
    imageAlt: 'Cavalier King Charles Spaniel puppy calmly offering a paw during a checkup',
    sections: [
      {
        heading: 'Schedule a Welcome Exam Within Week One',
        paragraphs: [
          'Even if your puppy or kitten received an initial vaccine before coming home, a welcoming nose-to-tail exam verifies healthy heart sounds, parasite protection, nutrition portions, and normal early growth.',
        ],
      },
      {
        heading: 'Build Positive Clinic Habits Early',
        paragraphs: [
          'Practice gently touching paws, lifting lips to look at baby teeth, and peeking inside ears for two seconds followed by a tiny reward at home. Those calm daily habits make lifelong veterinary and dental care effortless.',
        ],
      },
    ],
    keyTakeaways: [
      'Bring all breeder, shelter, or rescue health records to your very first clinic appointment.',
      'Space vaccines cleanly at 3–4 week intervals until 16 weeks of age for reliable immunity.',
      'Pair gentle paw and mouth handling with rewards to create lifelong vet-visit confidence.',
    ],
  },
  {
    slug: 'decoding-pet-food-labels-portion-accuracy',
    title: 'Beyond Marketing Claims: How to Choose Evidence-Backed Daily Pet Nutrition',
    category: 'Pet Nutrition',
    excerpt:
      'Ingredient lists rarely tell the whole nutritional story. Learn how veterinarians evaluate nutrient balance, calorie density, and healthy body condition.',
    authorSlug: 'dr-priya-sharma',
    authorName: 'Dr. Priya Sharma, DVM',
    authorRole: 'Internal Medicine & Feline Care Veterinarian',
    publishedDate: 'October 19, 2026',
    readTime: '5 min read',
    image: CLINIC_IMAGES.aboutClinicCare,
    imageAlt: 'Veterinarian discussing nutrition and daily wellness with a pet parent',
    sections: [
      {
        heading: 'Focus on Complete Nutrients, Not Trend Words',
        paragraphs: [
          'Dogs and cats require specific bioavailable amino acids, fatty acids, vitamins, and minerals rather than trendy marketing phrases. Look for nutritional adequacy statements verified by feeding trials or veterinary nutritionists.',
        ],
      },
      {
        heading: 'Why Measuring Cups Drift Over Time',
        paragraphs: [
          'Heaping scoops can silently add 15–25% extra daily calories, especially for small dogs and indoor cats. Weighing daily kibble on a simple kitchen gram scale keeps lean body condition remarkably consistent.',
        ],
      },
    ],
    keyTakeaways: [
      'Use a kitchen gram scale rather than visual scooping for accurate daily portions.',
      'Keep treats under 10% of total daily calories so essential nutrients stay balanced.',
      'Ask your veterinarian before switching to therapeutic, raw, or home-cooked diets.',
    ],
  },
  {
    slug: 'understanding-core-vs-lifestyle-pet-vaccines',
    title: 'Core vs. Lifestyle Vaccines: How We Personalise Every Immunisation Plan',
    category: 'Vaccination',
    excerpt:
      'Not every dog or cat faces the same infectious risks. Here is how veterinary guidelines balance strong protection with thoughtful individualised schedules.',
    authorSlug: 'dr-hannah-lindstrom',
    authorName: 'Dr. Hannah Lindstrom, DVM',
    authorRole: 'Chief Veterinary Officer',
    publishedDate: 'October 11, 2026',
    readTime: '4 min read',
    image: CLINIC_IMAGES.heroVetExam,
    imageAlt: 'Golden retriever receiving a gentle pre-vaccination wellness check',
    sections: [
      {
        heading: 'What Makes a Vaccine “Core”?',
        paragraphs: [
          'Core vaccines protect against widespread, severe, or legally mandated diseases—such as Rabies and DHPP for dogs, and Rabies and FVRCP for cats—regardless of whether a pet travels frequently.',
        ],
      },
      {
        heading: 'Matching Lifestyle Vaccines to Real Daily Habits',
        paragraphs: [
          'Dogs who hike near standing water or wildlife benefit from Leptospirosis protection, while regular daycare or grooming guests benefit from Bordetella immunity. Reviewing your lifestyle annually keeps protection precise.',
        ],
      },
    ],
    keyTakeaways: [
      'Core vaccines safeguard against serious diseases every pet can encounter.',
      'Lifestyle vaccines depend on boarding, grooming, trails, and local wildlife exposure.',
      'Every vaccine visit includes a full physical exam to confirm your pet is healthy first.',
    ],
  },
  {
    slug: 'dental-health-dogs-signs-beyond-bad-breath',
    title: 'More Than Bad Breath: Protecting Your Dog’s Teeth and Heart Through Oral Care',
    category: 'Dog Health',
    excerpt:
      'Over 70% of adult dogs show early periodontal changes beneath the gumline. Discover how dental radiographs and simple home care prevent silent pain.',
    authorSlug: 'dr-alejandro-vargas',
    authorName: 'Dr. Alejandro Vargas, DVM',
    authorRole: 'Dentistry & Preventive Care Lead',
    publishedDate: 'October 2, 2026',
    readTime: '5 min read',
    image: CLINIC_IMAGES.serviceSurgeryDental,
    imageAlt: 'Modern veterinary dental and surgical suite equipped for oral care',
    sections: [
      {
        heading: 'Why White Crowns Can Still Hide Below-Gum Disease',
        paragraphs: [
          'Nearly two-thirds of a dog’s tooth structure sits below the gumline. Professional cleanings paired with digital dental X-rays catch root abscesses and bone loss that cannot be seen in an awake mouth exam.',
        ],
      },
      {
        heading: 'Building a 30-Second Home Routine',
        paragraphs: [
          'Even brushing three to four evenings a week with enzymatic pet-safe toothpaste dramatically slows plaque mineralisation between professional cleanings.',
        ],
      },
    ],
    keyTakeaways: [
      'Never use human toothpaste—choose veterinary-formulated enzymatic flavours.',
      'Avoid overly hard bones or antlers that commonly fracture upper premolar teeth.',
      'Annual oral grading helps time professional cleanings before extractions become necessary.',
    ],
  },
  {
    slug: 'preparing-anxious-pets-stress-free-vet-visits',
    title: 'How to Prepare an Anxious Dog or Cat for a Calm Veterinary Visit',
    category: 'Pet Behaviour',
    excerpt:
      'A calm appointment starts long before walking through the clinic door. Practical carrier training, timing tips, and arrival cues that truly lower stress.',
    authorSlug: 'dr-marcus-adebayo',
    authorName: 'Dr. Marcus Adebayo, VMD',
    authorRole: 'Senior Veterinary Surgeon',
    publishedDate: 'September 24, 2026',
    readTime: '4 min read',
    image: CLINIC_IMAGES.facilityReception,
    imageAlt: 'Calm sunlit veterinary clinic reception designed with separated dog and cat alcoves',
    sections: [
      {
        heading: 'Turn the Carrier Into Everyday Furniture',
        paragraphs: [
          'Leave your cat’s carrier open in a sunlit living-room corner lined with a familiar sweatshirt and occasional treats so it feels like a safe den rather than a once-a-year alarm signal.',
        ],
      },
      {
        heading: 'Tell Us Ahead of Time',
        paragraphs: [
          'Let our reception team know if your dog prefers quiet spaces away from other dogs or if pre-visit calming support has helped previously. We gladly escort anxious pets directly from your vehicle into a quiet room.',
        ],
      },
    ],
    keyTakeaways: [
      'Drape a light breathable towel over cat carriers during car rides to reduce visual stress.',
      'Bring your dog slightly hungry along with high-value soft treats from home.',
      'Ask about “happy visits” where puppies or shy dogs pop in purely for treats and gentle hellos.',
    ],
  },
  {
    slug: 'keeping-senior-dogs-active-comfortable-year-round',
    title: 'Keeping Senior Dogs Mobile, Mentally Sharp, and Comfortable After Age Seven',
    category: 'Senior Pet Care',
    excerpt:
      'Small adjustments to traction rugs, warm-up walks, and semi-annual wellness exams can preserve joyful movement well into your dog’s golden years.',
    authorSlug: 'dr-marcus-adebayo',
    authorName: 'Dr. Marcus Adebayo, VMD',
    authorRole: 'Senior Veterinary Surgeon',
    publishedDate: 'September 14, 2026',
    readTime: '5 min read',
    image: CLINIC_IMAGES.ctaVetCompanion,
    imageAlt: 'Veterinarian greeting an energetic senior Border Collie and owner in the sunlit atrium',
    sections: [
      {
        heading: 'Consistency Beats Weekend Marathons',
        paragraphs: [
          'Gentle, shorter daily walks maintain joint fluid circulation and lean hind-limb muscle far better than long, infrequent weekend outings that leave older joints sore the next morning.',
        ],
      },
      {
        heading: 'Simple Home Adjustments Make a Huge Difference',
        paragraphs: [
          'Non-slip runners across hardwood floors, slightly raised food bowls for tall breeds, and supportive orthopaedic bedding reduce everyday strain immediately.',
        ],
      },
    ],
    keyTakeaways: [
      'Switch to twice-yearly veterinary exams once your dog enters the senior stage.',
      'Add traction runners on slippery hallways to protect aging hips and knees.',
      'Gentle sniff walks stimulate cognitive vitality even when pace slows down.',
    ],
  },
];

export interface FaqEntry {
  id: string;
  category: 'Appointments & Visits' | 'Preventive & Diagnostics' | 'Urgent Care & Surgery' | 'First-Time Pet Parents';
  question: string;
  answer: string;
  homepage?: boolean;
}

export const FAQ_ENTRIES: FaqEntry[] = [
  {
    id: 'book-appointment',
    category: 'Appointments & Visits',
    question: 'How can I book a veterinary appointment?',
    answer:
      'You can request an appointment online anytime through our Book an Appointment page by selecting your preferred date, time window, and consultation reason, or call our reception desk directly at (503) 555-0194 during opening hours.',
    homepage: true,
  },
  {
    id: 'first-consultation-bring',
    category: 'First-Time Pet Parents',
    question: "What should I bring to my pet's first consultation?",
    answer:
      'Please bring any previous vaccination or medical records, the name or photo of your pet’s current food and medications, a list of questions you would like to cover, and your pet’s favourite treats. Cats travel most comfortably in a secure top-opening carrier lined with a familiar blanket.',
    homepage: true,
  },
  {
    id: 'vaccination-services',
    category: 'Preventive & Diagnostics',
    question: 'Do you provide vaccination services?',
    answer:
      'Yes. We provide complete puppy, kitten, and adult core and lifestyle vaccinations following a full physical examination. Our doctors tailor schedules to your companion’s age, health history, and daily activities, and issue digital vaccination certificates immediately.',
    homepage: true,
  },
  {
    id: 'preventive-consultation',
    category: 'Preventive & Diagnostics',
    question: 'Can I consult a veterinarian for preventive healthcare?',
    answer:
      'Absolutely. Preventive consultations are the cornerstone of our clinic. Even when your dog or cat seems completely healthy, wellness visits establish personal health baselines, review dental and nutritional needs, and catch quiet changes early.',
    homepage: true,
  },
  {
    id: 'urgent-attention',
    category: 'Urgent Care & Surgery',
    question: 'What should I do if my pet needs urgent medical attention?',
    answer:
      'During clinic hours, call our urgent care line immediately at (503) 555-0199 so our veterinary team can triage symptoms over the phone and prepare a treatment bay before you arrive. For overnight or critical ICU emergencies outside clinic hours, our phone line provides direct contact details for our partner 24-hour emergency hospitals.',
    homepage: true,
  },
  {
    id: 'diagnostic-services',
    category: 'Preventive & Diagnostics',
    question: 'Do you provide diagnostic services?',
    answer:
      'Yes. Our clinic features an in-house pathology laboratory for same-visit blood and urine panels, low-dose digital X-ray imaging, veterinary abdominal and cardiac ultrasound, blood pressure monitoring, and clinical microscopy.',
    homepage: true,
  },
  {
    id: 'prepare-visit',
    category: 'Appointments & Visits',
    question: 'How can I prepare my pet for a veterinary visit?',
    answer:
      'Keep dogs on a short, secure non-retractable leash and bring cats inside a sturdy carrier draped with a light cloth. If your pet tends to feel nervous around new environments or other animals, let us know when booking so we can escort you directly into a quiet consultation suite.',
    homepage: true,
  },
  {
    id: 'transparent-estimates',
    category: 'Appointments & Visits',
    question: 'Will I receive a clear cost estimate before diagnostics or treatment?',
    answer:
      'Yes. Your veterinarian always walks through recommended options and provides a clear written estimate before performing laboratory testing, imaging, or procedures.',
  },
  {
    id: 'surgical-fasting',
    category: 'Urgent Care & Surgery',
    question: 'Does my pet need to fast before dental or surgical procedures?',
    answer:
      'Typically adult dogs and cats fast from solid food overnight before anaesthesia while keeping access to fresh water until morning. Our surgical nurse confirms exact fasting instructions tailored to your pet’s age and medical profile the day before.',
  },
  {
    id: 'new-puppy-timing',
    category: 'First-Time Pet Parents',
    question: 'How soon after adopting a puppy or kitten should we schedule a visit?',
    answer:
      'We recommend booking a welcome wellness visit within the first 5 to 7 days at home so we can verify overall health, confirm parasite protection, and map out upcoming immunisations cleanly.',
  },
];
