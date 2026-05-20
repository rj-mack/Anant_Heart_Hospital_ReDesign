import { useState, useEffect, useRef } from "react";
import { 
  MapPin, Clock, Phone, HeartPulse, Activity, TrendingDown, FlameKindling, 
  Microscope, ShieldAlert, MonitorPlay, HeartHandshake, Stethoscope, FlaskConical, 
  Truck, PlusCircle, CheckCircle2, ChevronRight, X, ArrowUpRight, Award, Trophy
} from "lucide-react";
import { SERVICES_DATA, FACILITIES_DATA } from "../data";
import { Service, Facility } from "../types";

// Helper component to render icons dynamically
function IconRenderer({ name, className = "w-6 h-6" }: { name: string; className?: string }) {
  switch (name) {
    case "HeartPulse": return <HeartPulse className={className} />;
    case "Activity": return <Activity className={className} />;
    case "TrendingDown": return <TrendingDown className={className} />;
    case "FlameKindling": return <FlameKindling className={className} />;
    case "Microscope": return <Microscope className={className} />;
    case "ShieldAlert": return <ShieldAlert className={className} />;
    case "MonitorPlay": return <MonitorPlay className={className} />;
    case "HeartHandshake": return <HeartHandshake className={className} />;
    case "Stethoscope": return <Stethoscope className={className} />;
    case "FlaskConical": return <FlaskConical className={className} />;
    case "Truck": return <Truck className={className} />;
    case "PlusCircle": return <PlusCircle className={className} />;
    default: return <HeartPulse className={className} />;
  }
}

// Stats counter component that triggers on scroll
function AnimatedCounter({ end, text, suffix = "", duration = 1500 }: { end: number; text: string; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let start = 0;
    const increment = end / (duration / 16); // ~60fps
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [hasStarted, end, duration]);

  return (
    <div ref={elementRef} className="flex flex-col items-center justify-center p-6 text-center transform hover:scale-105 transition-all duration-300">
      <div className="text-4xl md:text-5.5xl font-extrabold text-white tracking-tight font-sans drop-shadow-sm">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="mt-2.5 text-xs md:text-sm font-semibold uppercase tracking-wider text-red-100 max-w-[200px]">
        {text}
      </div>
    </div>
  );
}

export default function ClinicalServices() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [expandedServices, setExpandedServices] = useState(false);

  return (
    <div className="w-full">
      {/* SECTION 2: QUICK INFO BAR */}
      <section className="bg-gradient-to-r from-red-800 to-red-950 text-white shadow-lg relative z-10 select-none">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-red-700/60 font-sans">
          <div className="p-6 md:p-8 flex items-start space-x-4">
            <span className="p-3 bg-red-700/40 rounded-xl mt-1 flex-shrink-0 animate-float">
              <MapPin className="w-6 h-6 text-white" />
            </span>
            <div>
              <p className="text-[11px] font-bold tracking-wider text-red-200 uppercase">Our Address</p>
              <h3 className="text-sm font-bold text-white mt-1 leading-relaxed">
                MIG 37 Old MLA Quarters, Jawahar Chowk, Bhopal, MP 462003
              </h3>
            </div>
          </div>

          <div className="p-6 md:p-8 flex items-start space-x-4">
            <span className="p-3 bg-red-700/40 rounded-xl mt-1 flex-shrink-0">
              <Clock className="w-6 h-6 text-white animate-pulse" />
            </span>
            <div>
              <p className="text-[11px] font-bold tracking-wider text-red-200 uppercase">Operational Hours</p>
              <h3 className="text-sm font-bold text-white mt-1 leading-relaxed">
                Open 24 Hours, 7 Days a Week
              </h3>
              <span className="inline-block mt-1 py-0.5 px-2 bg-emerald-500/25 border border-emerald-500/40 rounded text-[10px] text-emerald-300 font-bold uppercase tracking-wider">
                ● Emergency Services Ready
              </span>
            </div>
          </div>

          <a href="tel:+919111277737" className="p-6 md:p-8 flex items-start space-x-4 group hover:bg-red-900/40 transition-colors duration-300">
            <span className="p-3 bg-red-700/40 rounded-xl mt-1 flex-shrink-0">
              <Phone className="w-6 h-6 text-white animate-bounce" />
            </span>
            <div className="flex-grow">
              <p className="text-[11px] font-bold tracking-wider text-red-200 uppercase flex items-center justify-between">
                <span>Emergency Helpdesk</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-red-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </p>
              <h3 className="text-xl font-black text-white mt-0.5 group-hover:text-red-100 transition-colors tracking-tight font-sans">
                +91 91112 77737
              </h3>
              <p className="text-[11px] text-red-200/90 mt-0.5 font-medium">Click to place immediate telephone call</p>
            </div>
          </a>
        </div>
      </section>

      {/* SECTION 3: ABOUT US */}
      <section id="about" className="py-20 md:py-28 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Column 1: Info text */}
            <div className="lg:col-span-7 flex flex-col items-start pr-0 lg:pr-6">
              <span className="inline-flex items-center space-x-2 py-1.5 px-3.5 bg-red-50 border border-red-100 rounded-full text-xs font-extrabold text-primary uppercase tracking-wider mb-6">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
                <span>Welcome to Anant Heart Hospital</span>
              </span>
              
              <h2 className="text-3.5xl md:text-4.5xl font-extrabold tracking-tight text-navy leading-tight mb-6 font-serif">
                Complete Cardiac Solutions <br className="hidden md:inline" />
                <span className="text-primary italic font-normal">in One Beautiful Place</span>
              </h2>

              <p className="text-base text-gray-600 leading-relaxed mb-6 font-sans">
                Anant Heart Hospital, located in the prominent heart of Bhopal, is a state-of-the-art super-specialty facility specializing in clinical and therapeutic cardiac care. Backed by a high-caliber team of <strong>five top-tier cardiologists</strong>, we are committed to diagnosing and treating heart diseases and circulatory anomalies using highly accurate evidence-based protocols.
              </p>

              <p className="text-base text-gray-600 leading-relaxed mb-8 font-sans">
                Whether you need specialized management for complex hypertension, irregular arrhythmias, permanent pacemaker device therapy, dynamic radial angioplasty, or regular preventative health assessments, we offer safe care customized to your systemic health.
              </p>

              {/* Accreditations Row */}
              <div className="w-full flex flex-wrap gap-3 mb-10">
                <span className="inline-flex items-center space-x-2 py-2 px-4 bg-gray-50 border border-gray-200 font-semibold text-xs text-navy rounded-xl">
                  <Award className="w-4.5 h-4.5 text-primary" />
                  <span>NABH Pre-Accredited Super Specialty</span>
                </span>
                <span className="inline-flex items-center space-x-2 py-2 px-4 bg-gray-50 border border-gray-200 font-semibold text-xs text-navy rounded-xl">
                  <CheckCircle2 className="w-4.5 h-4.5 text-primary" />
                  <span>Certified Critical Care CCU Staff</span>
                </span>
                <span className="inline-flex items-center space-x-2 py-2 px-4 bg-emerald-50 border border-emerald-100 font-semibold text-xs text-emerald-800 rounded-xl">
                  <Trophy className="w-4.5 h-4.5 text-emerald-600" />
                  <span>20,000+ Lifesaving Success Cases</span>
                </span>
              </div>

              {/* Trigger Button for Collapsible Modal */}
              <button
                onClick={() => setShowAboutModal(true)}
                className="group inline-flex items-center space-x-2 px-6 py-3.5 border-2 border-primary hover:bg-primary text-primary hover:text-white rounded-xl font-bold text-sm tracking-wide transition-all duration-300 shadow-md shadow-red-500/5 active:scale-[0.98]"
              >
                <span>Read More About Our Mission</span>
                <ChevronRight className="w-4.5 h-4.5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            {/* Column 2: Stacked Visual elements (Replaces image placeholder right) */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-[420px] lg:max-w-none">
                {/* Visual Backdrop Frame */}
                <div className="absolute top-4 -left-4 w-full h-full bg-red-100 rounded-3xl -z-10 transform -rotate-1"></div>
                {/* Main Feature Layout Block */}
                <div className="bg-navy rounded-3xl p-8 md:p-10 shadow-2xl text-white relative overflow-hidden border border-navy-light">
                  <div className="absolute top-0 right-0 p-8 opacity-10">
                    <MonitorPlay className="w-40 h-40 text-white" />
                  </div>
                  
                  <span className="inline-block py-1 px-2.5 bg-primary/20 border border-primary/40 rounded text-[10px] text-primary-light font-bold uppercase tracking-wider mb-6">
                    Bhopal Division Integrity
                  </span>
                  
                  <h3 className="text-xl md:text-2xl font-bold font-serif mb-4 leading-snug text-white">
                    Clinical Standards Backed by India&apos;s Senior Directors
                  </h3>
                  
                  <ul className="space-y-4 text-sm text-gray-300 font-sans mt-6">
                    <li className="flex items-start space-x-3">
                      <span className="p-1 bg-red-950 text-primary-light rounded-md flex-shrink-0 mt-0.5">
                        <CheckCircle2 className="w-4 h-4" />
                      </span>
                      <span>Regular outpatient clinics for non-invasive heart screenings</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <span className="p-1 bg-red-950 text-primary-light rounded-md flex-shrink-0 mt-0.5">
                        <CheckCircle2 className="w-4 h-4" />
                      </span>
                      <span>High success rates in permanent dual-chamber pacemaker implants</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <span className="p-1 bg-red-950 text-primary-light rounded-md flex-shrink-0 mt-0.5">
                        <CheckCircle2 className="w-4 h-4" />
                      </span>
                      <span>Radial primary angioplasties within the gold-standard golden hour window</span>
                    </li>
                  </ul>

                  <div className="mt-8 pt-6 border-t border-gray-800 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Accretion Status</p>
                      <p className="text-sm font-semibold text-white/95 mt-0.5">Clinical Grade NABH Level</p>
                    </div>
                    <span className="py-1 px-3 bg-red-600 font-bold text-[10px] text-white rounded-full uppercase tracking-wider animate-pulse">
                      Verified Pre-Accredited
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 4: OUR SERVICES */}
      <section id="services" className="py-20 md:py-28 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block py-1 px-3 bg-red-50 text-primary border border-red-100 rounded-full text-xs font-black tracking-wider uppercase mb-3">
              Cardiac Specializations
            </span>
            <h2 className="text-3xl md:text-4.5xl font-extrabold tracking-tight text-navy font-serif">
              Our Clinical Cardiac Services
            </h2>
            <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
            <p className="text-gray-500 text-sm md:text-base mt-4 font-sans font-medium">
              We provide broad and scientifically proven cardiac disciplines under strict sanitization protocols.
            </p>
          </div>

          {/* Service Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES_DATA.map((service) => (
              <div 
                key={service.id}
                onClick={() => setSelectedService(service)}
                className="bg-white rounded-[24px] p-8 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-[0_25px_60px_rgba(192,57,43,0.07)] hover:border-red-100 hover:scale-[1.01] transition-all duration-300 ease-out cursor-pointer flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Accent red top line visible on hover */}
                <div className="absolute top-0 left-0 w-full h-[4px] bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>

                <div>
                  <div className="p-3.5 bg-red-50/70 group-hover:bg-primary group-hover:text-white text-primary rounded-xl inline-block transition-colors duration-300 mb-6 border border-red-100/30">
                    <IconRenderer name={service.icon} className="w-5.5 h-5.5" />
                  </div>
                  <h3 className="text-xl font-bold text-navy group-hover:text-primary transition-colors font-serif leading-snug mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed font-sans mb-6">
                    {service.description}
                  </p>
                </div>

                <div className="flex items-center space-x-1.5 text-xs font-bold text-slate-400 tracking-wide pt-4 border-t border-slate-100/80 group-hover:text-primary transition-colors duration-300">
                  <span>Read Detailed Overview</span>
                  <ChevronRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>

          {/* Expansion Panel Button */}
          <div className="text-center mt-12">
            {!expandedServices ? (
              <button 
                onClick={() => setExpandedServices(true)}
                className="px-7 py-3 bg-red-50 text-primary border border-red-100 hover:bg-primary hover:text-white rounded-xl font-bold text-xs tracking-wider uppercase transition-all duration-300"
              >
                View Service Preparation Guide
              </button>
            ) : (
              <div className="bg-white max-w-4xl mx-auto rounded-2xl p-6 md:p-8 border border-gray-200 shadow-lg text-left transition-all duration-500">
                <div className="flex justify-between items-center pb-4 border-b border-gray-100 mb-6">
                  <h4 className="text-base font-black text-navy uppercase tracking-wider font-sans">
                    📋 Patient Guidelines & Consultation Preparation
                  </h4>
                  <button 
                    onClick={() => setExpandedServices(false)}
                    className="p-1 hover:bg-red-50 rounded text-red-500 font-bold text-xs uppercase"
                  >
                    Hide Guide [x]
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-600 font-sans leading-relaxed">
                  <div>
                    <h5 className="font-extrabold text-navy mb-2">📌 Outpatient Department (OPD) Tips</h5>
                    <ul className="space-y-2 list-disc list-inside">
                      <li>Bring all past ECG, Echo, or Angiography records.</li>
                      <li>Carry your current pharmaceutical packets / prescription logs.</li>
                      <li>Avoid heavy caffeine consumption 2 hours prior to ECG or Echo.</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-extrabold text-navy mb-2">📌 For Stress Test (TMT) / Diagnostics</h5>
                    <ul className="space-y-2 list-disc list-inside">
                      <li>Wear loose, comfortable cotton athletic garments.</li>
                      <li>Have a light breakfast, but do not eat a heavy meal preceding the treadmill.</li>
                      <li>Inform doctors immediately if you take diabetic blood thinners.</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* DETAILED SERVICE OVERLAY DIALOG MODAL */}
      {selectedService && (
        <div className="fixed inset-0 bg-navy/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl relative border border-gray-100 animate-slideUp">
            <button 
              onClick={() => setSelectedService(null)}
              className="absolute top-5 right-5 p-2 rounded-xl text-gray-400 hover:text-primary hover:bg-red-50 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="flex items-center space-x-3.5 mb-6">
              <span className="p-3 bg-red-50 text-primary border border-red-100 rounded-xl">
                <IconRenderer name={selectedService.icon} />
              </span>
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-primary-light">Specialized Treatment</span>
                <h3 className="text-xl md:text-2xl font-bold font-serif text-navy leading-tight">{selectedService.title}</h3>
              </div>
            </div>

            <p className="text-gray-500 text-sm italic mb-4 font-sans underline decoration-red-100">
              {selectedService.description}
            </p>

            <div className="text-gray-600 text-sm leading-relaxed mb-6 font-sans">
              <h4 className="font-extrabold text-navy mb-2 text-xs uppercase tracking-wider">Clinical Scope Of Work</h4>
              {selectedService.details}
            </div>

            <div className="bg-red-50 p-4 rounded-xl border border-red-100/60 flex items-center space-x-3 text-xs mb-6">
              <div className="p-1 bg-primary text-white rounded-full">
                <CheckCircle2 className="w-3.5 h-3.5" />
              </div>
              <span className="text-primary-dark font-semibold font-sans">
                Book for {selectedService.title} directly using our quick scheduler.
              </span>
            </div>

            <div className="flex space-x-3">
              <a 
                href="#appointment-section"
                onClick={() => setSelectedService(null)}
                className="flex-1 text-center py-3 bg-primary hover:bg-primary-dark text-white rounded-xl font-bold text-sm tracking-wide transition-colors"
              >
                Request Slot
              </a>
              <button 
                onClick={() => setSelectedService(null)}
                className="px-5 py-3 border border-gray-300 hover:bg-gray-50 text-gray-600 rounded-xl font-semibold text-sm transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ABOUT US MISSION OVERLAY DIALOG MODAL */}
      {showAboutModal && (
        <div className="fixed inset-0 bg-navy/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-8 md:p-10 shadow-2xl relative max-h-[90vh] overflow-y-auto border border-gray-100">
            <button 
              onClick={() => setShowAboutModal(false)}
              className="absolute top-5 right-5 p-2 rounded-xl text-gray-400 hover:text-primary hover:bg-red-50 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="inline-block py-1 px-2.5 bg-red-50 border border-red-100 rounded text-[10px] text-primary font-bold uppercase tracking-wider mb-3">
              Our Vision & Credo
            </span>
            <h3 className="text-2.5xl font-bold font-serif text-navy mb-6">Serving Hearts with Scientific Devotion</h3>

            <div className="space-y-6 text-sm text-gray-600 font-sans leading-relaxed">
              <div>
                <h4 className="font-extrabold text-navy mb-1.5 uppercase tracking-wide text-xs">Healthcare Transparency</h4>
                <p>
                  At Anant Heart Hospital, we operate on complete fiscal integrity. Every procedure cost, clinical consumable, and doctor consultancy fee is clearly made transparent prior to hospital stays, avoiding distressing bill shocks.
                </p>
              </div>
              <div>
                <h4 className="font-extrabold text-navy mb-1.5 uppercase tracking-wide text-xs">Continuous Upgrades</h4>
                <p>
                  Central India requires state-of-the-art facilities. We continually invest in upgrading our diagnostic capabilities, sterile environment filters, pacing devices, and nursing response mechanisms to keep up with dynamic guidelines set by the Cardiologists Society of India (CSI).
                </p>
              </div>
              <div>
                <h4 className="font-extrabold text-navy mb-1.5 uppercase tracking-wide text-xs">The Director&apos;s Covenant</h4>
                <p>
                  Prof. Dr. Vikas Goyal, Dr. Prashant Shrivastava and Dr. Brijesh Shrivastava combine over 60 years of combined cardiovascular clinical experience. They supervise every critical care plan explicitly, assuring that patients are never treated with cookie-cutter prescriptions.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-100 flex justify-end space-x-3">
              <a 
                href="#contact" 
                onClick={() => setShowAboutModal(false)}
                className="px-6 py-3 bg-navy hover:bg-navy-light text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors"
              >
                Know Our Location
              </a>
              <button 
                onClick={() => setShowAboutModal(false)}
                className="px-6 py-3 bg-primary hover:bg-primary-dark text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors"
              >
                Understood, Thank You
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FACILITIES SECTOR */}
      <section id="facilities" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block py-1 px-3 bg-red-50 text-primary border border-red-100 rounded-full text-xs font-black tracking-wider uppercase mb-3">
              Critical Infrastructure
            </span>
            <h2 className="text-3xl md:text-4.5xl font-extrabold tracking-tight text-navy font-serif">
              Accredited Clinical Facilities
            </h2>
            <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
            <p className="text-gray-500 text-sm md:text-base mt-4 font-sans font-medium">
              We host cutting-edge emergency, vascular diagnostics, and critical intensive spaces in Bhopal.
            </p>
          </div>

          {/* Facilities Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FACILITIES_DATA.map((fac) => (
              <div 
                key={fac.id}
                className="p-8 rounded-[24px] bg-slate-50/50 border border-slate-100 flex flex-col justify-between hover:bg-white hover:border-red-100 hover:shadow-[0_20px_50px_rgba(0,0,0,0.03)] transition-all duration-301 group"
              >
                <div>
                  <div className="mb-6 p-3 bg-red-50/60 text-primary group-hover:bg-primary group-hover:text-white rounded-xl inline-block border border-red-100/30 transition-colors duration-300">
                    <IconRenderer name={fac.icon} className="w-5.5 h-5.5" />
                  </div>
                  <h3 className="text-xl font-bold text-navy mb-3 font-serif leading-snug group-hover:text-primary transition-colors duration-300">
                    {fac.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed font-sans mb-5">
                    {fac.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100/80 flex items-center justify-between text-[11px] font-bold">
                  <span className="text-slate-400 uppercase tracking-wider">Feature Spec</span>
                  <span className="text-primary uppercase tracking-wider bg-red-50/80 px-2.5 py-1 rounded-lg border border-red-100/30 font-semibold">
                    {fac.feature}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: STATS COUNTER */}
      <section className="bg-gradient-to-br from-red-700 via-primary to-primary-dark py-12 md:py-16 text-white shadow-inner relative overflow-hidden">
        {/* Absolute Background Accent Design Element */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.05),transparent)] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 divide-x-0 divide-y lg:divide-y-0 lg:divide-x divide-red-500/50 md:divide-gray-100/10">
            <AnimatedCounter end={20000} text="Happy Patients Recovered" suffix="+" />
            <AnimatedCounter end={5} text="Expert Senior Cardiologists" suffix="" />
            <AnimatedCounter end={2000} text="Diagnostic Procedures" suffix="+" />
            <AnimatedCounter end={24} text="Emergency Active Helpdesk" suffix="/7" />
          </div>
        </div>
      </section>
    </div>
  );
}
