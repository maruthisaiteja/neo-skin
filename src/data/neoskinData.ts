export type TreatmentPillarId = 'skin' | 'hair' | 'laser' | 'contouring';

export interface TreatmentItem {
  id: string;
  pillar: TreatmentPillarId;
  title: string;
  summary: string;
  technology: string;
  duration: string;
  expectedResult: string;
  highlight?: string;
  image: string;
}

export interface ConsultationGoal {
  id: string;
  label: string;
  shortLabel: string;
  treatmentValue: string;
  device: string;
  duration: string;
  timeline: string;
  doctorFocus: string;
  offerTag?: string;
}

export interface DoctorProfile {
  id: string;
  name: string;
  credentials: string;
  specialty: string;
  bio: string;
  image: string;
}

export interface JourneyStep {
  step: string;
  title: string;
  italicWord: string;
  description: string;
  detail: string;
  surface: 'blush' | 'peach' | 'white' | 'charcoal';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export type GalleryCategoryId =
  | 'all'
  | 'acne-scars'
  | 'pigmentation-tone'
  | 'hair-regrowth'
  | 'brows-lips';

export interface BeforeAfterCase {
  id: string;
  category: Exclude<GalleryCategoryId, 'all'>;
  categoryLabel: string;
  title: string;
  clinicalNote: string;
  layoutMode: 'split-pair' | 'composite';
  beforeImage?: string;
  afterImage?: string;
  compositeImage?: string;
  compareDefaultSplit?: number;
  supportsWipe?: boolean;
  stackInSplit?: boolean;
  containMedia?: boolean;
  aspectClass: string;
  matchedTreatment: string;
  sourceTag: string;
}

export const KONDAPUR_INFO = {
  brandName: 'NeoSkin',
  subtitle: 'Advanced Medical Cosmetology Centre',
  branchName: 'Kondapur Branch',
  addressLine1: '4th Floor, TVRR Majestic, 401',
  addressLine2: 'Botanical Garden Rd, Sri Ram Nagar, Kondapur',
  cityPin: 'Hyderabad, Telangana 500084',
  fullAddress:
    '4th Floor, TVRR Majestic, 401, Botanical Garden Rd, Kondapur, Sri Ram Nagar, Kondapur, Hyderabad, Telangana 500084',
  phoneDisplay: '+91 83740 70909',
  phoneHref: 'tel:+918374070909',
  centralPhoneDisplay: '+91 80084 39226',
  centralPhoneHref: 'tel:+918008439226',
  email: 'info@neoskin.in',
  hoursDisplay: 'Monday – Sunday: 10:00 AM – 07:00 PM',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Neoskin+cosmetology+centre+kondapur+4th+Floor+TVRR+Majestic+401+Botanical+Garden+Rd+Kondapur+Hyderabad+500084',
};

export const HERO_HOTSPOTS = [
  {
    id: 'hydrafacial',
    label: '10-in-1 HydraFacial',
    badge: 'Kondapur Signature',
    detail: 'Acid peel, gentle extraction & deep peptide hydration @ ₹999',
    coords: { top: '26%', left: '52%' },
  },
  {
    id: 'laser',
    label: 'US-FDA Laser Suite',
    badge: 'Lumenis & Nd:YAG',
    detail: 'Painless hair reduction in 3–4 sittings & Q-Switched pigment toning',
    coords: { top: '42%', left: '68%' },
  },
];

export const MODALITY_TICKER = [
  '10-in-1 HydraFacial @ ₹999',
  'Lumenis LightSheer Laser',
  'Q-Switched Nd:YAG Toning',
  'Fractional CO2 Scar Revision',
  'GFC & PRP Hair Restoration',
  'FUT · FUE · Robot Hair Transplant',
  'HIFU Non-Surgical Lift',
  'Thread Lift & Dermal Fillers',
  'Tatvam Botanical Formulations',
];

export const CONSULTATION_GOALS: ConsultationGoal[] = [
  {
    id: 'hydrafacial',
    label: '10-in-1 HydraFacial @ ₹999',
    shortLabel: 'HydraFacial @ ₹999',
    treatmentValue: '10-in-1 HydraFacial',
    device: 'Vortex Hydro-Dermabrasion + Peptide Infusion',
    duration: '45 Mins · Zero Downtime',
    timeline: 'Instant glass-skin glow in 1st visit',
    doctorFocus: 'Dr. Padmavathi & Clinical Aesthetics Team',
    offerTag: 'Ad Special @ ₹999',
  },
  {
    id: 'laser-hair',
    label: 'Laser Hair Reduction',
    shortLabel: 'Laser Hair Removal',
    treatmentValue: 'Laser Hair Reduction (Men & Women)',
    device: 'US-FDA Lumenis LightSheer Diode',
    duration: '30–60 Mins · Chill-Tip Comfort',
    timeline: 'Visible reduction across 3–4 sittings',
    doctorFocus: 'Dr. Sneha · Laser Dermatology',
    offerTag: 'Men & Women',
  },
  {
    id: 'acne-scars',
    label: 'Acne & Scar Removal',
    shortLabel: 'Acne & Scars',
    treatmentValue: 'Laser Acne & Scar Removal',
    device: 'Fractional CO2 Laser + Medical Peels',
    duration: '40 Mins · Topical Numbing',
    timeline: 'Progressive collagen smoothing in 4–6 visits',
    doctorFocus: 'Dr. Sneha · Dermatology',
  },
  {
    id: 'pigmentation',
    label: 'Pigmentation & Melasma',
    shortLabel: 'Pigmentation / Glow',
    treatmentValue: 'Pigmentation & Melasma Therapy',
    device: 'Fractional Q-Switched Nd:YAG + Cosmelan',
    duration: '35 Mins · Lunch-Hour Visit',
    timeline: 'Noticeable tone clarity in 2–4 sessions',
    doctorFocus: 'Dr. Padmavathi & Dr. Sneha',
  },
  {
    id: 'hair-restoration',
    label: 'Hair Fall, GFC & Transplant',
    shortLabel: 'Hair GFC / Transplant',
    treatmentValue: 'GFC & PRP Hair Regrowth',
    device: 'Trichoscopy + Autologous GFC / FUE-FUT',
    duration: '45 Mins · Doctor Evaluation',
    timeline: 'Shedding control within 4–8 weeks',
    doctorFocus: 'Trichology & Hair Restoration Unit',
  },
  {
    id: 'anti-aging',
    label: 'Anti-Aging, HIFU & Fillers',
    shortLabel: 'HIFU & Thread Lift',
    treatmentValue: 'Anti-Aging, HIFU & Thread Lift',
    device: 'High-Intensity Focused Ultrasound + Fillers',
    duration: '45–60 Mins · Non-Surgical',
    timeline: 'Contour lift visible from 1st session',
    doctorFocus: 'Dr. Jitesh Shetty · Face Contouring',
  },
];

export const TREATMENT_PILLARS = [
  {
    id: 'skin' as TreatmentPillarId,
    verticalTitle: 'skin care',
    headline: 'Clinical Glow & Barrier Repair',
    description:
      '10-in-1 HydraFacial, acne scar remodeling, melasma laser toning, and Tatvam medical care.',
    cta: 'Explore Skin Care',
    image: '/images/pillar-skin.jpg',
    count: '6 Protocols',
  },
  {
    id: 'hair' as TreatmentPillarId,
    verticalTitle: 'hair restoration',
    headline: 'Trichology & Hair Regrowth',
    description:
      'GFC & PRP follicle stimulation, anti-hair-fall care, non-surgical infusion, and FUE/FUT transplants.',
    cta: 'Explore Hair Care',
    image: '/images/pillar-hair.jpg',
    count: '4 Protocols',
  },
  {
    id: 'laser' as TreatmentPillarId,
    verticalTitle: 'laser & sculpting',
    headline: 'US-FDA Laser & Anti-Aging',
    description:
      'Lumenis LightSheer hair reduction, Q-Switched tattoo removal, HIFU lift, and RF contouring.',
    cta: 'Explore Laser Suite',
    image: '/images/pillar-laser.jpg',
    count: '4 Protocols',
  },
];

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'hydra-facial',
    pillar: 'skin',
    title: '10-in-1 HydraFacial',
    summary:
      'Gentle acid peel, vortex pore extraction, and antioxidant peptide infusion for instant luminosity.',
    technology: 'Hydro-Dermabrasion · Peptide Fusion',
    duration: '45 mins',
    expectedResult: 'Immediate hydration & clarity',
    highlight: 'Featured @ ₹999',
    image: '/images/pillar-skin.jpg',
  },
  {
    id: 'skin-pigmentation',
    pillar: 'skin',
    title: 'Pigmentation & Melasma Therapy',
    summary:
      'Precision melanin clearance for uneven tone, sun spots, freckles, and stubborn melasma.',
    technology: 'Q-Switched Nd:YAG · Cosmelan',
    duration: '35 mins',
    expectedResult: 'Tone evenness in 2–4 visits',
    image: '/images/results-clarity.jpg',
  },
  {
    id: 'acne-scar-removal',
    pillar: 'skin',
    title: 'Laser Acne & Scar Removal',
    summary:
      'Breakout control paired with deep collagen remodeling to smooth pitted scars and enlarged pores.',
    technology: 'Fractional CO2 Laser · Medical Peels',
    duration: '40 mins',
    expectedResult: 'Smoother texture over 4–6 sessions',
    image: '/images/pillar-skin.jpg',
  },
  {
    id: 'skin-brightening',
    pillar: 'skin',
    title: 'Skin Brightening & Medi Facial',
    summary:
      'Clinical Glutathione protocols, photo facials, and glow medi-facials for face and body radiance.',
    technology: 'Glutathione · Superficial & Deep Peels',
    duration: '45 mins',
    expectedResult: 'Brighter tone from session 1',
    image: '/images/results-clarity.jpg',
  },
  {
    id: 'anti-aging-hifu',
    pillar: 'skin',
    title: 'Anti-Aging, HIFU & Thread Lift',
    summary:
      'Non-surgical brow, cheek, and jawline lifting using HIFU, Feather Thread Lifts, and dermal fillers.',
    technology: 'HIFU · Feather Thread Lift · Fillers',
    duration: '50 mins',
    expectedResult: 'Firmer contour in 1–2 visits',
    image: '/images/clinic-suite.jpg',
  },
  {
    id: 'tatvam-skincare',
    pillar: 'skin',
    title: 'Tatvam Organic & Clinical Care',
    summary:
      'Doctor-formulated cleansers, toners, under-eye creams, and botanical hair oils for daily maintenance.',
    technology: 'Formulated by Dr. Jitesh Shetty',
    duration: 'Home Regimen',
    expectedResult: 'Sustained barrier protection',
    image: '/images/pillar-skin.jpg',
  },
  {
    id: 'gfc-prp-hair',
    pillar: 'hair',
    title: 'GFC & PRP Hair Regrowth',
    summary:
      'Autologous growth factors delivered to dormant follicles to arrest shedding and thicken density.',
    technology: 'Growth Factor Concentrate · PRP',
    duration: '45 mins',
    expectedResult: 'Reduced fall in 4–8 weeks',
    highlight: 'High Demand',
    image: '/images/pillar-hair.jpg',
  },
  {
    id: 'hair-transplant',
    pillar: 'hair',
    title: 'Hair Transplantation & Hairline Design',
    summary:
      'Natural-density frontal hairline reconstruction, eyebrow grafts, and body hair restoration.',
    technology: 'FUE · FUT · Robot-Assisted Transplant',
    duration: 'Day-Care Procedure',
    expectedResult: 'Permanent natural hairline growth',
    image: '/images/pillar-hair.jpg',
  },
  {
    id: 'anti-dandruff-hairfall',
    pillar: 'hair',
    title: 'Anti-Hair Fall & Scalp Therapy',
    summary:
      'Targeted scalp protocol for seborrheic dermatitis, persistent dandruff, and telogen shedding.',
    technology: 'Digital Trichoscopy · Scalp Care',
    duration: '35 mins',
    expectedResult: 'Calmer scalp from week 2',
    image: '/images/pillar-hair.jpg',
  },
  {
    id: 'non-surgical-hair',
    pillar: 'hair',
    title: 'Non-Surgical Hair Restoration',
    summary:
      'Breathable cosmetic skin hair infusion systems and custom natural-look patches for instant density.',
    technology: 'Cosmetic Skin Hair Infusion',
    duration: '60 mins',
    expectedResult: 'Instant full coverage',
    image: '/images/pillar-hair.jpg',
  },
  {
    id: 'laser-hair-reduction',
    pillar: 'laser',
    title: 'Laser Hair Reduction (Men & Women)',
    summary:
      'Painless follicle reduction engineered for Indian skin tones, showing visible drop in 3–4 sittings.',
    technology: 'Lumenis LightSheer Diode Laser',
    duration: '30–60 mins',
    expectedResult: 'Up to 80–90% reduction in 3–4 sittings',
    highlight: '3–4 Sittings',
    image: '/images/pillar-laser.jpg',
  },
  {
    id: 'tattoo-removal',
    pillar: 'laser',
    title: 'Precision Tattoo & Spot Removal',
    summary:
      'High-peak nanosecond pulses fragment tattoo ink and dermal spots cleanly without scarring.',
    technology: 'Fractional Q-Switched Nd:YAG',
    duration: '30 mins',
    expectedResult: 'Progressive ink clearance',
    image: '/images/pillar-laser.jpg',
  },
  {
    id: 'microblading-pmu',
    pillar: 'laser',
    title: 'Microblading & Permanent Makeup',
    summary:
      'Natural hair-stroke eyebrow framing and semi-permanent lip blush tailored to facial symmetry.',
    technology: 'Medical Micropigmentation',
    duration: '75 mins',
    expectedResult: 'Defined brows & lip tone',
    image: '/images/results-clarity.jpg',
  },
  {
    id: 'rf-cautery-body',
    pillar: 'contouring',
    title: 'Body Contouring & RF Cautery',
    summary:
      'Non-invasive double chin sculpting, lipo laser tightening, plus RF cautery for warts, tags, and moles.',
    technology: 'Lipo Laser · RF Cavitation · RF Cautery',
    duration: '40 mins',
    expectedResult: 'Targeted sculpting & clean removal',
    image: '/images/clinic-suite.jpg',
  },
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    step: '01',
    title: 'Clinical Skin & Scalp',
    italicWord: 'Mapping',
    description:
      'Doctor-led evaluation of your skin barrier, pigment depth, or hair follicle density in Kondapur.',
    detail: 'Digital Trichoscopy · Fitzpatrick Calibration · Zero Rush',
    surface: 'blush',
  },
  {
    step: '02',
    title: 'Personalized Medical',
    italicWord: 'Protocol',
    description:
      'Custom combination of medical peels, laser wavelengths, or growth factors tailored to your exact concern.',
    detail: 'Transparent Sitting Plan · Clear Pricing · Written Care',
    surface: 'white',
  },
  {
    step: '03',
    title: 'US-FDA Precision',
    italicWord: 'Execution',
    description:
      'Delivered in sterile treatment suites with calibrated Lumenis LightSheer, Nd:YAG, Fractional CO2, and HIFU.',
    detail: 'Medical Supervision · Chill-Tip Comfort · Minimal Downtime',
    surface: 'peach',
  },
  {
    step: '04',
    title: 'Sustained Barrier',
    italicWord: 'Aftercare',
    description:
      'Structured recovery guidance and Tatvam home care so results keep compounding between visits.',
    detail: 'Week-by-Week Follow-Up · Direct Kondapur Support',
    surface: 'charcoal',
  },
];

export const CLINICAL_TIMELINE = [
  {
    phase: 'Session 01 · Day 1',
    title: 'Immediate Calm & Decongestion',
    detail: 'Vortex cleansing and barrier hydration restore luminosity without redness.',
  },
  {
    phase: 'Weeks 2 – 4',
    title: 'Tone Evenness & Active Control',
    detail: 'Q-Switched toning and follicular care clear post-acne marks and shedding.',
  },
  {
    phase: 'Weeks 6 – 8',
    title: 'Collagen & Density Remodeling',
    detail: 'Fractional laser, HIFU, or GFC stimulation rebuild smoother texture and thicker hair.',
  },
];

export const GALLERY_CATEGORIES: { id: GalleryCategoryId; label: string }[] = [
  { id: 'all', label: 'All Happy Clients' },
  { id: 'acne-scars', label: 'Acne & Scars' },
  { id: 'pigmentation-tone', label: 'Pigmentation & Tone' },
  { id: 'hair-regrowth', label: 'Hair Regrowth' },
  { id: 'brows-lips', label: 'Brows & Lips' },
];

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: 'acne-scar-remodeling',
    category: 'acne-scars',
    categoryLabel: 'Acne & Scars',
    title: 'Acne Scar Treatment',
    clinicalNote: 'Visible cheek scar softening and smoother skin texture across treated area.',
    layoutMode: 'split-pair',
    beforeImage: '/images/gallery/acne-scar-treatment-before.webp',
    afterImage: '/images/gallery/acne-scar-treatment-after.webp',
    supportsWipe: true,
    stackInSplit: true,
    compareDefaultSplit: 50,
    aspectClass: 'aspect-[4/3]',
    matchedTreatment: 'Laser Acne & Scar Removal',
    sourceTag: 'NeoSkin Happy Clients · Brochure',
  },
  {
    id: 'pigmentation-clearance',
    category: 'pigmentation-tone',
    categoryLabel: 'Pigmentation & Tone',
    title: 'Pigmentation Treatment',
    clinicalNote: 'Targeted patch clearance and brighter cheek uniformity without harsh irritation.',
    layoutMode: 'split-pair',
    beforeImage: '/images/gallery/pigmentation-treatment-before.webp',
    afterImage: '/images/gallery/pigmentation-treatment-after.webp',
    supportsWipe: true,
    compareDefaultSplit: 50,
    aspectClass: 'aspect-[4/3]',
    matchedTreatment: 'Pigmentation & Melasma Therapy',
    sourceTag: 'NeoSkin Happy Clients · Brochure',
  },
  {
    id: 'acne-post-marks',
    category: 'acne-scars',
    categoryLabel: 'Acne & Scars',
    title: 'Acne & Post-Acne Marks',
    clinicalNote: 'Calm resolution of active inflammatory breakouts and lingering red-brown marks.',
    layoutMode: 'split-pair',
    beforeImage: '/images/gallery/acne-post-acne-marks-before.webp',
    afterImage: '/images/gallery/acne-post-acne-marks-after.webp',
    supportsWipe: false,
    compareDefaultSplit: 50,
    aspectClass: 'aspect-[4/3]',
    matchedTreatment: 'Laser Acne & Scar Removal',
    sourceTag: 'NeoSkin Happy Clients · Brochure',
  },
  {
    id: 'hair-regrowth-hairline',
    category: 'hair-regrowth',
    categoryLabel: 'Hair Regrowth',
    title: 'Hair Regrowth · Hairline',
    clinicalNote: 'Improved temporal hairline coverage and fuller marginal strand growth.',
    layoutMode: 'split-pair',
    beforeImage: '/images/gallery/hair-regrowth-hairline-before.webp',
    afterImage: '/images/gallery/hair-regrowth-hairline-after.webp',
    supportsWipe: false,
    aspectClass: 'aspect-[4/3]',
    matchedTreatment: 'GFC & PRP Hair Regrowth',
    sourceTag: 'NeoSkin Happy Clients · Brochure',
  },
  {
    id: 'hair-regrowth-scalp',
    category: 'hair-regrowth',
    categoryLabel: 'Hair Regrowth',
    title: 'Hair Regrowth · Scalp Density',
    clinicalNote: 'Denser mid-scalp parting and reduced visible scalp show-through.',
    layoutMode: 'split-pair',
    beforeImage: '/images/gallery/hair-regrowth-scalp-before.webp',
    afterImage: '/images/gallery/hair-regrowth-scalp-after.webp',
    supportsWipe: false,
    aspectClass: 'aspect-[4/3]',
    matchedTreatment: 'GFC & PRP Hair Regrowth',
    sourceTag: 'NeoSkin Happy Clients · Brochure',
  },
  {
    id: 'facial-skin-tone',
    category: 'pigmentation-tone',
    categoryLabel: 'Pigmentation & Tone',
    title: 'Facial Skin Tone Clarity',
    clinicalNote: 'Documented full-face tone balancing and calmer under-eye and cheek luminosity.',
    layoutMode: 'split-pair',
    beforeImage: '/images/gallery/facial-skin-tone-before.webp',
    afterImage: '/images/gallery/facial-skin-tone-after.webp',
    supportsWipe: true,
    compareDefaultSplit: 50,
    aspectClass: 'aspect-[4/3]',
    matchedTreatment: 'Skin Brightening & Medi Facial',
    sourceTag: 'Documented Outcome · Unconfirmed Protocol',
  },
  {
    id: 'facial-redness-calm',
    category: 'pigmentation-tone',
    categoryLabel: 'Pigmentation & Tone',
    title: 'Facial Redness Reduction',
    clinicalNote: 'Visible calming across nasal bridge and malar cheeks with gentler skin tone.',
    layoutMode: 'split-pair',
    beforeImage: '/images/gallery/facial-redness-before.webp',
    afterImage: '/images/gallery/facial-redness-after.webp',
    supportsWipe: false,
    aspectClass: 'aspect-[4/3]',
    matchedTreatment: '10-in-1 HydraFacial',
    sourceTag: 'Documented Outcome · Unconfirmed Protocol',
  },
  {
    id: 'permanent-eyebrow-case-1',
    category: 'brows-lips',
    categoryLabel: 'Brows & Lips',
    title: 'Permanent Eyebrow Make-Up · Case 01',
    clinicalNote: 'Micro-stroke brow reconstruction adding crisp arch symmetry over sparse brows.',
    layoutMode: 'split-pair',
    beforeImage: '/images/gallery/permanent-eyebrow-1-before.webp',
    afterImage: '/images/gallery/permanent-eyebrow-1-after.webp',
    supportsWipe: false,
    stackInSplit: true,
    compareDefaultSplit: 50,
    aspectClass: 'aspect-[4/3]',
    matchedTreatment: 'Microblading & Permanent Makeup',
    sourceTag: 'NeoSkin Happy Clients · Brochure',
  },
  {
    id: 'permanent-eyebrow-case-2',
    category: 'brows-lips',
    categoryLabel: 'Brows & Lips',
    title: 'Permanent Eyebrow Make-Up · Case 02',
    clinicalNote: 'Balanced brow framing and soft hair-stroke density tailored to eye shape.',
    layoutMode: 'split-pair',
    beforeImage: '/images/gallery/permanent-eyebrow-2-before.webp',
    afterImage: '/images/gallery/permanent-eyebrow-2-after.webp',
    supportsWipe: false,
    stackInSplit: true,
    compareDefaultSplit: 50,
    aspectClass: 'aspect-[4/3]',
    matchedTreatment: 'Microblading & Permanent Makeup',
    sourceTag: 'NeoSkin Happy Clients · Brochure',
  },
  {
    id: 'lip-pigmentation-case',
    category: 'brows-lips',
    categoryLabel: 'Brows & Lips',
    title: 'Lip Pigmentation Treatment',
    clinicalNote: 'Neutralization of dark lip borders for an even, natural healthy lip shade.',
    layoutMode: 'split-pair',
    beforeImage: '/images/gallery/lip-pigmentation-before.webp',
    afterImage: '/images/gallery/lip-pigmentation-after.webp',
    supportsWipe: true,
    stackInSplit: true,
    compareDefaultSplit: 50,
    aspectClass: 'aspect-[4/3]',
    matchedTreatment: 'Microblading & Permanent Makeup',
    sourceTag: 'NeoSkin Happy Clients · Brochure',
  },
  {
    id: 'lip-tinting-blush',
    category: 'brows-lips',
    categoryLabel: 'Brows & Lips',
    title: 'Lip Pigmentation & Tinting',
    clinicalNote: 'Stacked Before & After view demonstrating soft rosy lip blush saturation.',
    layoutMode: 'composite',
    compositeImage: '/images/gallery/lip-tinting.webp',
    containMedia: true,
    aspectClass: 'aspect-[4/3]',
    matchedTreatment: 'Microblading & Permanent Makeup',
    sourceTag: 'NeoSkin Happy Clients · Brochure',
  },
  {
    id: 'lip-post-treatment-day3',
    category: 'brows-lips',
    categoryLabel: 'Brows & Lips',
    title: 'Lip Healing · Right After vs Day 3',
    clinicalNote: 'Early post-procedure progression showing swelling settling nicely by Day 3.',
    layoutMode: 'composite',
    compositeImage: '/images/gallery/lip-post-treatment.webp',
    containMedia: true,
    aspectClass: 'aspect-[4/3]',
    matchedTreatment: 'Microblading & Permanent Makeup',
    sourceTag: 'Post-Treatment Progress · Brochure',
  },
  {
    id: 'facial-photo-series',
    category: 'acne-scars',
    categoryLabel: 'Acne & Scars',
    title: '4-Stage Facial Progress Series',
    clinicalNote: 'Sequential four-panel visual tracking of gradual complexion brightening and clarity.',
    layoutMode: 'composite',
    compositeImage: '/images/gallery/facial-photo-series.webp',
    aspectClass: 'aspect-[16/5]',
    matchedTreatment: '10-in-1 HydraFacial',
    sourceTag: 'Documented Series · Unconfirmed Protocol',
  },
];

export const DOCTORS: DoctorProfile[] = [
  {
    id: 'dr-padmavathi',
    name: 'Dr. Padmavathi',
    credentials: 'MBBS, PG Cosmetology',
    specialty: 'Clinical Cosmetology & Permanent Aesthetics',
    bio: 'Trained at the Indian Institute of Cosmetology Mumbai and the International School of Cosmetology, specializing in clinical skin rejuvenation and permanent lip & brow artistry.',
    image: '/images/dr-padmavathi.jpg',
  },
  {
    id: 'dr-sneha',
    name: 'Dr. Sneha',
    credentials: 'MBBS, DDVL, FAM (Germany)',
    specialty: 'Medical Dermatology & Laser Protocols',
    bio: 'Dermatologist with fellowship training in Aesthetic Medicine (Germany), guiding evidence-based acne scar, pigmentation, and laser safety protocols.',
    image: '/images/dr-sneha.webp',
  },
  {
    id: 'dr-jitesh-shetty',
    name: 'Dr. Jitesh Shetty',
    credentials: 'MBBS, D.V.D, M.D (A.M), F.A.G.E, M.R.S.H (London), F.W.S.I.M (USA)',
    specialty: 'Thread Lifts, Fillers & Formulations',
    bio: 'Pioneer in non-surgical face contouring techniques (Thread Lifts & Dermal Fillers) and developer of NeoSkin’s Tatvam clinical skincare range.',
    image: '/images/dr-jitesh-shetty.jpg',
  },
];

export const KONDAPUR_FAQS: FaqItem[] = [
  {
    question: 'Where exactly is the NeoSkin Kondapur clinic located?',
    answer:
      '4th Floor, TVRR Majestic, 401, Botanical Garden Rd, Sri Ram Nagar, Kondapur, Hyderabad 500084 — a 6–8 minute drive from HITEC City and Gachibowli.',
  },
  {
    question: 'What are the Kondapur clinic hours and direct phone number?',
    answer:
      'Open Monday through Sunday from 10:00 AM to 07:00 PM. Call our Kondapur front desk directly on +91 83740 70909 or book your slot online right below the hero section.',
  },
  {
    question: 'How does the 10-in-1 HydraFacial @ ₹999 session work?',
    answer:
      'It combines gentle acid peeling, painless vortex extraction, and peptide serum infusion to clear congested pores and hydrate dull or reactive skin in 45 minutes.',
  },
  {
    question: 'Is Lumenis LightSheer laser hair reduction safe for Indian skin tones?',
    answer:
      'Yes. Calibrated for Indian phototypes with integrated chill-tip comfort, typically delivering visible permanent reduction in 3–4 planned sittings.',
  },
  {
    question: 'Do you offer Hair Transplant and GFC/PRP treatments at NeoSkin?',
    answer:
      'Yes. Following a scalp trichoscopy evaluation, we offer medical regrowth plans, GFC, PRP, non-surgical hair infusion, and FUE/FUT transplants.',
  },
  {
    question: 'How many sessions are needed for acne scars or pigmentation?',
    answer:
      'Superficial tanning responds within 1–2 chemical peel or Q-Switched toning visits; deeper melasma or pitted acne scars generally follow a 4–6 session Fractional CO2 plan.',
  },
];
