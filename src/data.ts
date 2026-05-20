import { Doctor, Service, Facility, GalleryItem, Testimonial } from "./types";

export const SERVICES_DATA: Service[] = [
  {
    id: "interventional",
    title: "Interventional Cardiology",
    description: "Expert coronary angiograms, angioplasties (PTCA), stent deployments, and pacemaker implantations.",
    details: "Using state-of-the-art digital flat-panel Cath Lab machinery, we perform emergency and planned coronary interventions. This includes drug-eluting stent placements, balloon catheterizations, permanent pacemaker insertions (PPI), and AICD implants with precise clinical safety.",
    icon: "HeartPulse"
  },
  {
    id: "heart-disease",
    title: "Heart Disease Treatment",
    description: "Comprehensive scientific management for coronary artery disease, heart failure, and valvular disorders.",
    details: "Holistic treatments tailored to the prevention, stabilization, and recovery of ischemia, chronic congestive heart failure (CHF), cardiomyopathy, and congenital heart defects. Regular follow-ups ensure optimal ventricular function and high quality of life.",
    icon: "Activity"
  },
  {
    id: "hypertension",
    title: "Hypertension Management",
    description: "Advanced monitoring, therapeutic control, and prevention of hypertension-related cardiac stress.",
    details: "Undoing silent heart stress through continuous target blood pressure tracking, echocardiographic assessments, customized pharmacological therapies, and heart-healthy lifestyle consulting to prevent strokes and left ventricular hypertrophy.",
    icon: "TrendingDown"
  },
  {
    id: "arrhythmia",
    title: "Arrhythmia Treatment",
    description: "Accurate diagnosis and therapeutic resolution for irregular, fast, or slow heartbeats.",
    details: "Expert diagnosis via 24-48 hour Holter telemetry, external event loops, and non-invasive pharmacology. Management of atrial fibrillation (AFib), bradycardia, and tachycardia with modern medicine and timely pacing referrals.",
    icon: "FlameKindling"
  },
  {
    id: "diagnostics",
    title: "Cardiac Diagnostics",
    description: "Rapid, highly precise diagnostics using 2D Echocardiography, TMT (Treadmill Test), ECG, and lipid testing.",
    details: "Our high-precision wing includes computerized 12-lead ECG, Color Doppler Echocardiography, Stress Tests (TMT), and an advanced bio-pathology lab for cardiac bio-markers like Troponin-I, CPK-MB, BNP, and rapid blood lipid profiles.",
    icon: "Microscope"
  },
  {
    id: "emergency",
    title: "24/7 Emergency Care",
    description: "Instant critical care for heart attacks, cardiac arrests, and major cardiovascular emergencies.",
    details: "A dedicated critical response team including high-dependency triage, ready-to-run Cath Lab teams, emergency thrombolysis capabilities, and rapid-response cardiorespiratory life support setups operating every single second of the day.",
    icon: "ShieldAlert"
  }
];

export const DOCTORS_DATA: Doctor[] = [
  {
    id: "dr-vikas-goyal",
    name: "Prof. Dr. Vikas Goyal",
    designation: "Director & Senior Consultant",
    qualifications: "MD (Medicine), DM (Cardiology)",
    specialty: "Clinical Cardiology, Preventative Heart Care & Heart Failure Expert",
    experience: "25+ Years of Academic and Clinical Excellence",
    avatar: "https://placehold.co/300x300/F2D7D5/C0392B?text=Dr.+Vikas+Goyal",
    bio: "Prof. Dr. Vikas Goyal is a legendary figure in central India's cardiac community. Known for his profound clinical acumen, he specializes in treating complex heart failure, hypertension syndromes, and long-term preventative wellness plans."
  },
  {
    id: "dr-prashant-shrivastava",
    name: "Dr. Prashant Shrivastava",
    designation: "Director & Interventional Cardiologist",
    qualifications: "MD (Medicine), DNB (Cardiology), FSCAI (USA)",
    specialty: "Interventional Cardiology (Radial Angioplasty), Structural Heart Disease",
    experience: "20+ Years in Complex Interventions",
    avatar: "https://placehold.co/300x300/E8F8F5/1B4F72?text=Dr.+Prashant+S.",
    bio: "Dr. Prashant Shrivastava is a distinguished Fellow of the Society for Cardiovascular Angiography and Interventions (FSCAI), USA. He is globally recognized for outstanding techniques in trans-radial coronary angioplasties and complex pacing."
  },
  {
    id: "dr-brijesh-shrivastava",
    name: "Dr. Brijesh Shrivastava",
    designation: "Director & Chief Interventional Cardiologist",
    qualifications: "DNB (Medicine), DNB (Cardiology), FESC (Europe)",
    specialty: "Coronary Interventions, Pacemakers & Device Therapy",
    experience: "18+ Years of Dynamic Medical Service",
    avatar: "https://placehold.co/300x300/EAF2F8/1F618D?text=Dr.+Brijesh+S.",
    bio: "Dr. Brijesh Shrivastava represents the cutting-edge of interventional cardiology in Madhya Pradesh. Awarded Fellow of the European Society of Cardiology (FESC), he specializes in high-risk angioplasties and therapeutic device implantations."
  },
  {
    id: "dr-rs-meena",
    name: "Dr. R. S. Meena",
    designation: "Advisor & Senior Cardiologist",
    qualifications: "MD (Medicine), DM (Cardiology)",
    specialty: "Advanced Echo Diagnostics, Ischemic Care & Pulmonary Hypertension",
    experience: "22+ Years in Senior Advisory Roles",
    avatar: "https://placehold.co/300x300/FEF9E7/B7950B?text=Dr.+R.+S.+Meena",
    bio: "Dr. Meena provides rich advisory and clinical consultations for acute coronary care and systemic heart conditions, ensuring clinical practices remain strictly aligned to international guidelines."
  },
  {
    id: "dr-rk-singh",
    name: "Dr. R. K. Singh",
    designation: "Advisor & Consultant Physician",
    qualifications: "MD (Medicine), DM (Cardiology)",
    specialty: "Rheumatic Heart Disease, General Cardiology & Diabetic Heart Syndromes",
    experience: "24+ Years of Expert Medical Consultation",
    avatar: "https://placehold.co/300x300/F5EEF8/6C3483?text=Dr.+R.+K.+Singh",
    bio: "Dr. R. K. Singh offers specialized focus in diabetic heart complications and general internal medicine complications, establishing comprehensive, multipronged wellness plans for geriatric patients."
  }
];

export const FACILITIES_DATA: Facility[] = [
  {
    id: "cath-lab",
    title: "Digital Flat-Panel Cath Lab",
    description: "Ultra-precise coronary diagnostics and angiography. Performs angioplasties and pacemaker installations round-the-clock.",
    icon: "MonitorPlay",
    feature: "24/7 Priority Emergency Access"
  },
  {
    id: "iccu",
    title: "Intensive Coronary Care Unit (ICCU)",
    description: "High-dependency cardiac care units equipped with advanced multi-parameter monitors, synchronized defibrillators, and central stations.",
    icon: "HeartHandshake",
    feature: "1:1 Dedicated Critical Staffing"
  },
  {
    id: "diagnostics-lab",
    title: "Non-Invasive Diagnostic Suite",
    description: "Fully digitalized computerized platforms for Stress Test TMT, Color Doppler Echocardiography, and 48-Hour Holter Telemetry.",
    icon: "Stethoscope",
    feature: "Instant Diagnostic Reporting"
  },
  {
    id: "bio-pathology",
    title: "24x7 Critical Pathology Wing",
    description: "Advanced immediate testing for critical cardiac markers including quantitative Troponin-I, D-dimer, NT-proBNP, and blood chemistry.",
    icon: "FlaskConical",
    feature: "Results within 45 Minutes"
  },
  {
    id: "ambulance",
    title: "Cardiac Ambulance Fleet",
    description: "Mobile life support vehicles carrying medical grade oxygen, defibrillators, transport ventilators, and professional paramedics.",
    icon: "Truck",
    feature: "Rapid City-wide Coverage"
  },
  {
    id: "pharmacy",
    title: "Critical In-House Pharmacy",
    description: "Direct stocking of essential cardiac emergency drugs, thrombolytics, medications, and general diagnostic supplies 24/7.",
    icon: "PlusCircle",
    feature: "100% Essential Stocks Maintained"
  }
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: "gallery-1",
    title: "Advanced Cardiac Cath Lab",
    category: "Facilities",
    imageUrl: "https://images.unsplash.com/photo-1579684389782-64d84b5e905d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "gallery-2",
    title: "Intensive Coronary Unit (ICCU)",
    category: "Patient Care",
    imageUrl: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "gallery-3",
    title: "Emergency Consultation OP",
    category: "Consultation",
    imageUrl: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "gallery-4",
    title: "Cardiac Echo Diagnostic Suite",
    category: "Diagnostics",
    imageUrl: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "gallery-5",
    title: "Comfort Patient Care Ward",
    category: "Patient Care",
    imageUrl: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "gallery-6",
    title: "Professional Hospital Entrance",
    category: "Hospital",
    imageUrl: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=600&q=80"
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "testi-1",
    name: "Rajesh K. Sharma",
    rating: 5,
    location: "Kolar Road, Bhopal",
    text: "My father was admitted in an emergency at 2 AM with severe chest pain. The team at Anant Heart Hospital responded instantly and performed angioplasty immediately. They literally saved his life. Dr. Brijesh Shrivastava was incredibly reassuring, and the ICU standards are world-class.",
    relationship: "Son of Patient"
  },
  {
    id: "testi-2",
    name: "Mrs. Meera Patidar",
    rating: 5,
    location: "Mandideep, MP",
    text: "Highly professional doctors and extremely cooperative nursing staff. I was nervous about my heart blockages, but Dr. Prashant explains everything so calmly. The hospital is very clean, and the NABH standards are fully maintained. Thank you for safe and affordable treatment.",
    relationship: "Coronary Patient"
  },
  {
    id: "testi-3",
    name: "Santosh Kumar Mishra",
    rating: 5,
    location: "Arera Colony, Bhopal",
    text: "I went for chronic high blood pressure and irregular heartbeat problems. Prof. Dr. Vikas Goyal prescribed an effective medicine regime that has finally normalized my blood pressure. The diagnostics lab is highly professional and quick. Highly recommended heart clinic.",
    relationship: "Consulted Outpatient"
  },
  {
    id: "testi-4",
    name: "Deepak Chaurasia",
    rating: 5,
    location: "Awadhpuri, Bhopal",
    text: "Fantastic emergency response! They brought the cardiac ambulance within 15 minutes of my call when my uncle fell ill. The medical technician inside was very competent and started treatment on the way itself. Excellent service in Bhopal.",
    relationship: "Relative of Patient"
  }
];

export const FAQS_DATA = [
  {
    question: "Do you have 24/7 cardiac emergency services?",
    answer: "Yes, absolutely. Our dedicated cardiac emergency services, ICCU beds, and coronary diagnostic labs operate 24 hours a day, 7 days a week, 365 days a year to manage heart attacks and heart rate anomalies immediately."
  },
  {
    question: "Is Anant Heart Hospital NABH Pre-Accredited?",
    answer: "Yes, Anant Heart Hospital has achieved NABH Pre-Accreditation. This ensures that we maintain the highest quality of clinical standards, sterile safety protocols, experienced staffing, and safe operational guidelines."
  },
  {
    question: "How do I book an appointment with a cardiologist?",
    answer: "You can book an appointment by filling out our online Consultation Appointment form, or by calling our direct helpline numbers (+91 91112 77737 or 0755-4858520). The scheduling team will confirm your slot immediately."
  },
  {
    question: "Is there a digital Flat-Panel Cath Lab at the hospital?",
    answer: "Yes, we have an in-house modern digital flat-panel Cath Lab. It allows our cardiologists to perform premium coronary angiography, radial angioplasty, and place pacemakers with advanced visual resolution and radiation safety."
  },
  {
    question: "What diagnostic tests are done in the hospital?",
    answer: "We perform digital electrocardiograms (ECG), Color Doppler Echocardiography (Echo), Treadmill Tests (TMT/Stress Tests), 24-48 hours Holter monitoring, and comprehensive emergency bio-pathology (TroP-I, D-Dimer, Lipids, etc.)."
  }
];
