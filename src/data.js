// ─────────────────────────────────────────────────────────────
//  SITE CONTENT — edit this file to update text, links, videos,
//  gallery photos and testimonials. No other file needs changing.
// ─────────────────────────────────────────────────────────────
import {
  Ribbon, Soup, Flower2, Mic, Layers, Activity, Wind,
} from 'lucide-react'

export const CONTACT = {
  phone: '+91 8770052841',
  phoneHref: 'tel:+918770052841',
  whatsapp: '918770052841', // used by the appointment form
  email: 'aditi04.diwan@gmail.com',
  emailHref: 'mailto:aditi04.diwan@gmail.com',
  // If you later get an online booking page, put its URL here and every
  // "Make Appointment" button will open it instead of the form.
  appointmentUrl: '',
}

export const SOCIAL = {
  youtube: 'https://www.youtube.com/', // TODO: replace with channel URL
  linkedin: 'https://www.linkedin.com/', // TODO: replace with profile URL
  instagram: 'https://www.instagram.com/', // TODO: replace with profile URL
}

export const CITIES = [
  { city: 'Raipur', pin: '492001' },
  { city: 'Jagdalpur', pin: '494001' },
  { city: 'Dhamtari', pin: '493773' },
]

export const TREATMENTS = [
  {
    id: 'breast-cancer',
    title: 'Breast Cancer',
    short: 'Breast Cancer',
    icon: Ribbon,
    summary:
      'Individualized plans for early-stage and advanced cases, designed to preserve appearance and function.',
    procedures: [
      'Breast-conserving and oncoplastic surgeries',
      'Sentinel Lymph Node Mapping',
      'Image-guided excision of non-palpable lumps',
      'Implant-based or autologous reconstruction',
    ],
  },
  {
    id: 'gi-cancer',
    title: 'Gastrointestinal Cancer',
    short: 'GI Cancer',
    icon: Soup,
    summary:
      'Open and minimally invasive techniques aiming for clear oncological margins with minimal disruption to digestive function.',
    procedures: [
      'Colon, rectal, stomach, and oesophageal cancers',
      'Pancreatic tumor surgeries',
      'Surgeries done by Laparoscopic, Robotic & Open approach',
    ],
  },
  {
    id: 'gynaecological-cancer',
    title: 'Gynaecological Cancer',
    short: 'Gynaecological Cancer',
    icon: Flower2,
    summary:
      'Full range of surgical options from early-stage uterine cancer to advanced ovarian disease, prioritizing fertility preservation where possible.',
    procedures: [
      'Minimally invasive uterus and cervix surgeries',
      'CRS with HIPEC for ovarian cancer',
      'Fertility-sparing procedures in select cases',
    ],
  },
  {
    id: 'head-neck-cancer',
    title: 'Head & Neck Cancer',
    short: 'Head & Neck Cancer',
    icon: Mic,
    summary:
      'Balancing aggressive disease control with preserving speech, swallowing, and appearance.',
    procedures: [
      'Oral cancer surgeries with flap reconstruction',
      'Laryngectomy with voice prosthesis',
      'Functional and aesthetic rehabilitation',
    ],
  },
  {
    id: 'peritoneal-malignancies',
    title: 'Peritoneal Surface Malignancies',
    short: 'Peritoneal Malignancies',
    icon: Layers,
    summary:
      'Specialized multidisciplinary intervention for cancers that have spread within the abdomen.',
    procedures: [
      'Cytoreductive surgery (CRS)',
      'Heated intraperitoneal chemotherapy (HIPEC)',
      'Compassionate treatment and multidisciplinary planning',
    ],
  },
  {
    id: 'thyroid-cancer',
    title: 'Thyroid Cancer',
    short: 'Thyroid Cancer',
    icon: Activity,
    summary:
      'Safe, complete tumor removal near delicate structures while minimizing risk to vocal and endocrine function.',
    procedures: [
      'Hemi or total thyroidectomy',
      'Central/lateral neck node dissection',
      'Preservation of nerve and parathyroid function',
    ],
  },
  {
    id: 'thoracic-oncology',
    title: 'Thoracic Oncology',
    short: 'Thoracic Oncology',
    icon: Wind,
    summary:
      'Surgical care for tumours of the lung, chest wall and mediastinum, using minimally invasive approaches where suitable.',
    procedures: [
      'Lung cancer resections',
      'Mediastinal and chest wall tumour surgery',
      'Minimally invasive (VATS / Robotic) approaches',
    ],
  },
]

export const LOCATIONS = [
  {
    name: 'Mittal Hospital',
    city: 'Raipur',
    pin: '492001',
    maps: 'https://www.google.com/maps/search/?api=1&query=Mittal+Hospital+Raipur+Chhattisgarh+492001',
    image: '', // optional: put a hospital photo in /public and write e.g. './mittal.jpg'
  },
  {
    name: 'Future Medicose',
    city: 'Jagdalpur',
    pin: '494001',
    maps: 'https://www.google.com/maps/search/?api=1&query=Future+Medicose+Jagdalpur+Chhattisgarh+494001',
    image: '',
  },
  {
    name: 'Dhamtari Christian Hospital (DCH)',
    city: 'Dhamtari',
    pin: '493773',
    maps: 'https://www.google.com/maps/search/?api=1&query=Dhamtari+Christian+Hospital+Dhamtari+Chhattisgarh+493773',
    image: '',
  },
]

// Paste the YouTube video ID (the part after "watch?v=") into youtubeId.
// While it is empty, the card shows a placeholder and links to the channel.
export const VIDEOS = [
  { title: 'Understanding Breast Cancer: Early Signs & Treatment Options', youtubeId: '', duration: '' },
  { title: 'What is CRS & HIPEC? Explained Simply', youtubeId: '', duration: '' },
  { title: 'Minimally Invasive & Robotic Cancer Surgery — What Patients Should Know', youtubeId: '', duration: '' },
]

// Gallery: put photos in /public/gallery/ and set src to './gallery/photo.jpg'.
// category must be one of GALLERY_FILTERS (except 'All').
export const GALLERY_FILTERS = ['All', 'Clinic & Consultations', 'Conferences & Awareness']
export const GALLERY = [
  { src: 'DOCTOR_PHOTO', caption: 'Dr. Aditi Deewan', category: 'Clinic & Consultations' },
  { src: '', caption: 'Patient consultation', category: 'Clinic & Consultations' },
  { src: '', caption: 'Operation theatre team', category: 'Clinic & Consultations' },
  { src: '', caption: 'Oncology conference talk', category: 'Conferences & Awareness' },
  { src: '', caption: 'Breast cancer awareness camp', category: 'Conferences & Awareness' },
  { src: '', caption: 'Community screening drive', category: 'Conferences & Awareness' },
]

// ⚠ PLACEHOLDER testimonials — replace with real patient feedback
// (shared with the patient's consent) before publishing the site.
export const TESTIMONIALS = [
  {
    name: 'Sunita V.',
    city: 'Raipur',
    tag: 'Breast Oncology',
    rating: 5,
    text:
      'From the first consultation Dr. Deewan explained every option patiently. The breast-conserving surgery went smoothly and I was back home within days. I felt heard throughout.',
  },
  {
    name: 'Ramesh K.',
    city: 'Jagdalpur',
    tag: 'Minimally Invasive Surgery',
    rating: 5,
    text:
      'My father had laparoscopic surgery for colon cancer. Recovery was much faster than we expected, and Doctor ma’am personally followed up after discharge.',
  },
  {
    name: 'Meena S.',
    city: 'Dhamtari',
    tag: 'Gynaecological Oncology',
    rating: 5,
    text:
      'Clear communication, honest advice and real compassion. She gave our family confidence at the most difficult time of our lives.',
  },
  {
    name: 'Anil T.',
    city: 'Raipur',
    tag: 'Thyroid Surgery',
    rating: 5,
    text:
      'My thyroidectomy was handled with great care — my voice is perfectly fine. The whole team was supportive at every step.',
  },
]
