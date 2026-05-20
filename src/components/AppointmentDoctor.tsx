import React, { useState } from "react";
import { 
  Users, Award, Activity, Calendar, ShieldCheck, Heart, Clock, Phone, 
  HelpCircle, ChevronDown, Check, Sparkles, UserCheck, AlertCircle, FileText
} from "lucide-react";
import { DOCTORS_DATA, FAQS_DATA } from "../data";
import { Doctor } from "../types";

export default function AppointmentDoctor() {
  const [selectedDocId, setSelectedDocId] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    message: "",
  });

  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [bookingReceipt, setBookingReceipt] = useState<{
    ticketNo: string;
    name: string;
    doctorName: string;
    phone: string;
    date: string;
  } | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    // Clear error on write
    if (formErrors[name]) {
      setFormErrors({
        ...formErrors,
        [name]: "",
      });
    }
  };

  const validateForm = () => {
    const errors: { [key: string]: string } = {};
    if (!formData.name.trim()) {
      errors.name = "Full Name is required";
    } else if (formData.name.trim().length < 3) {
      errors.name = "Name must be at least 3 characters";
    }

    // Indian Phone format: can be 10 digits
    const cleanPhone = formData.phone.trim().replace(/[^0-9]/g, "");
    if (!formData.phone.trim()) {
      errors.phone = "Phone Number is required";
    } else if (cleanPhone.length < 10) {
      errors.phone = "Provide a valid 10-digit mobile number";
    }

    if (!formData.date) {
      errors.date = "Please pick a consultation date";
    } else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        errors.date = "Appointment date cannot be in the past";
      }
    }

    if (!selectedDocId) {
      errors.doctorId = "Please pre-select a specialist";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      const doctorObj = DOCTORS_DATA.find((d) => d.id === selectedDocId);
      // Generate a random ticket ID
      const randomTicket = "AH-" + Math.floor(100000 + Math.random() * 900000);
      setBookingReceipt({
        ticketNo: randomTicket,
        name: formData.name,
        doctorName: doctorObj ? doctorObj.name : "Senior Duty Cardiologist",
        phone: formData.phone,
        date: formData.date,
      });

      // Clear the Form
      setFormData({
        name: "",
        phone: "",
        date: "",
        message: "",
      });
      setSelectedDocId("");
    }
  };

  // Quick select doctor and scroll to appointment section
  const handleQuickBook = (docId: string) => {
    setSelectedDocId(docId);
    const targetElement = document.getElementById("appointment-section");
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="w-full">
      {/* SECTION 5: OUR DOCTORS */}
      <section id="doctors" className="py-20 md:py-28 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block py-1 px-3 bg-red-50 text-primary border border-red-100 rounded-full text-xs font-black tracking-wider uppercase mb-3">
              Elite Medical Staff
            </span>
            <h2 className="text-3xl md:text-4.5xl font-extrabold tracking-tight text-navy font-serif">
              Meet Our Expert Cardiologists
            </h2>
            <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
            <p className="text-gray-500 text-sm md:text-base mt-4 font-sans font-medium">
              Consult with India&apos;s leading cardiac surgeons and disease management specialists.
            </p>
          </div>

          {/* Desktop/Mobile Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {DOCTORS_DATA.map((doc, idx) => (
              <div 
                key={doc.id}
                className="bg-white rounded-[24px] p-7 border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.01)] hover:shadow-[0_25px_60px_rgba(192,57,43,0.05)] hover:border-red-100 transition-all duration-300 flex flex-col justify-between group overflow-hidden relative"
              >
                {/* Director / Advisor tag */}
                <div className="absolute top-4 right-4 z-10">
                  <span className={`text-[9px] tracking-wider uppercase font-extrabold px-2.5 py-1 rounded-lg ${
                    doc.designation.includes("Director") 
                      ? "bg-red-50 text-primary border border-red-100/30" 
                      : "bg-slate-100 text-slate-700 font-medium"
                  }`}>
                    {doc.designation.includes("Director") ? "Director" : "Senior Advisor"}
                  </span>
                </div>

                <div>
                  {/* Doctor Profile Picture Placement */}
                  <div className="flex items-center space-x-4 mb-6 pt-2">
                    <img 
                      src={doc.avatar} 
                      alt={doc.name} 
                      className="w-18 h-18 rounded-2xl object-cover ring-4 ring-red-50/50 group-hover:ring-red-100 transition-all duration-300 flex-shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h3 className="text-xl font-bold text-navy group-hover:text-primary transition-colors font-serif leading-tight">
                        {doc.name}
                      </h3>
                      <p className="text-xs text-primary font-bold tracking-wide mt-1">
                        {doc.designation}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 mb-6 text-xs font-sans">
                    <div className="pb-3 border-b border-slate-100/80">
                      <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider mb-0.5">Credentials</p>
                      <p className="font-bold text-slate-700 leading-snug">{doc.qualifications}</p>
                    </div>
                    <div className="pb-3 border-b border-slate-100/80">
                      <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider mb-0.5">Core Specialty</p>
                      <p className="text-slate-600 font-semibold leading-snug">{doc.specialty}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider mb-0.5">Focus Summary</p>
                      <p className="text-slate-500 leading-relaxed font-normal mt-1 line-clamp-3">
                        {doc.bio}
                      </p>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => handleQuickBook(doc.id)}
                  className="w-full text-center py-3.5 bg-red-50/40 hover:bg-primary text-primary hover:text-white rounded-xl font-bold text-xs tracking-wider uppercase transition-all duration-300 border border-red-100/30 flex items-center justify-center space-x-1"
                >
                  <Calendar size={13} className="mr-1 inline" />
                  <span>Consult {doc.name.split(" ").slice(-1)[0]}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: WHY CHOOSE US */}
      <section className="py-20 md:py-28 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block py-1 px-3 bg-red-50 text-primary border border-red-100 rounded-full text-xs font-black tracking-wider uppercase mb-3">
              Unmatched Advantages
            </span>
            <h2 className="text-3xl md:text-4.5xl font-extrabold tracking-tight text-navy font-serif">
              Why Patients Trust Anant Heart Hospital
            </h2>
            <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
            <p className="text-gray-500 text-sm md:text-base mt-4 font-sans font-medium">
              Setting local benchmarks in diagnostic safety, emergency timelines, and compassionate treatment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            <div className="p-8 rounded-2xl bg-gray-50 border border-gray-200/50 flex space-x-5">
              <span className="p-3 bg-red-50 border border-red-100 rounded-xl h-fit text-primary">
                <Award className="w-6 h-6" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-navy mb-2 font-serif">Top-Rated Cardiologists</h3>
                <p className="text-sm text-gray-500 leading-relaxed font-sans">
                  Our clinical protocols are guided by five elite board-certified cardiologists with FSCAI (USA) and FESC (Europe) memberships, assuring top expertise.
                </p>
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-gray-50 border border-gray-200/50 flex space-x-5">
              <span className="p-3 bg-red-50 border border-red-100 rounded-xl h-fit text-primary">
                <Activity className="w-6 h-6" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-navy mb-2 font-serif">Advanced Medical Facilities</h3>
                <p className="text-sm text-gray-500 leading-relaxed font-sans">
                  Equipped with a modern digital Flat-Panel Cath Lab, advanced fully automated pathology lab, digital color-doppler 2D Echo systems, and TMT machines.
                </p>
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-gray-50 border border-gray-200/50 flex space-x-5">
              <span className="p-3 bg-red-50 border border-red-100 rounded-xl h-fit text-primary">
                <Heart className="w-6 h-6" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-navy mb-2 font-serif">Compassionate Patient Care</h3>
                <p className="text-sm text-gray-500 leading-relaxed font-sans">
                  Ensuring comfortable multi-tiered patient wards, highly transparent treatment invoicing, and dedicated 1-to-1 ICU nurses for critical pacings.
                </p>
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-gray-50 border border-gray-200/50 flex space-x-5">
              <span className="p-3 bg-red-50 border border-red-100 rounded-xl h-fit text-primary">
                <Clock className="w-6 h-6" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-navy mb-2 font-serif">24/7 Emergency Response</h3>
                <p className="text-sm text-gray-500 leading-relaxed font-sans">
                  Always-active high-dependency emergency ward with mobile cardiac ambulances and life support technicians to secure crucial stabilization windows.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: APPOINTMENT SCHEDULER */}
      <section id="appointment-section" className="py-20 md:py-24 bg-gradient-to-br from-red-900 to-red-950 text-white relative">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left columnar helper panel */}
            <div className="lg:col-span-5 text-left">
              <span className="inline-block py-1 px-3 bg-white/15 backdrop-blur-sm border border-white/20 rounded text-[10px] text-red-200 font-extrabold uppercase tracking-wide mb-4">
                Rapid Hospital Booking
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight font-serif text-white mb-4 leading-tight">
                Schedule Your Cardiac Consultation
              </h2>
              <p className="text-red-100 text-sm leading-relaxed mb-6 font-sans">
                Book standard outpatients clinics, routine coronary echo, pacemaker safety trials, or general cardiovascular evaluations with our top team.
              </p>

              <div className="space-y-4 pt-4 border-t border-red-800/60 font-sans">
                <a href="tel:+919111277737" className="flex items-center space-x-3 group">
                  <span className="p-2.5 bg-white/10 rounded-lg text-white group-hover:bg-primary transition-all">
                    <Phone size={15} />
                  </span>
                  <div>
                    <p className="text-[10px] text-red-300 font-extrabold uppercase">Direct Booking Hotlines</p>
                    <p className="text-base font-extrabold hover:text-red-200 transition-colors">+91 91112 77737</p>
                    <p className="text-[11px] text-red-300">0755-4858520</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Right columnar interactive Form */}
            <div className="lg:col-span-7 bg-white rounded-[32px] p-8 md:p-10 shadow-[0_25px_60px_rgba(0,0,0,0.25)] border border-white/10">
              <form onSubmit={handleFormSubmit} className="space-y-6">
                
                {/* Specialty Cardiologist Dropdown Selection */}
                <div>
                  <label htmlFor="doctor-select" className="block text-[10px] font-extrabold text-navy uppercase tracking-wider mb-2">
                    Select Cardiologist Specialist *
                  </label>
                  <select
                    id="doctor-select"
                    name="doctorId"
                    value={selectedDocId}
                    onChange={(e) => {
                      setSelectedDocId(e.target.value);
                      if (formErrors.doctorId) {
                        setFormErrors({ ...formErrors, doctorId: "" });
                      }
                    }}
                    className={`w-full p-4 bg-slate-50/60 border rounded-xl text-xs font-semibold text-navy focus:outline-none focus:bg-white focus:ring-4 focus:ring-primary/5 transition-all duration-200 ${
                      formErrors.doctorId ? "border-red-500/70 focus:ring-red-500/10" : "border-slate-100 focus:border-primary/50"
                    }`}
                  >
                    <option value="">-- Click to choose a specialist --</option>
                    {DOCTORS_DATA.map((doc) => (
                      <option key={doc.id} value={doc.id}>
                        {doc.name} - {doc.designation.split("|")[0]}
                      </option>
                    ))}
                  </select>
                  {formErrors.doctorId && (
                    <p className="text-[11px] text-red-600 font-bold mt-1.5 flex items-center space-x-1 font-sans">
                      <AlertCircle size={12} />
                      <span>{formErrors.doctorId}</span>
                    </p>
                  )}
                </div>

                {/* Patient details fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name-input" className="block text-[10px] font-extrabold text-navy uppercase tracking-wider mb-2">
                      Patient Full Name *
                    </label>
                    <input
                      id="name-input"
                      type="text"
                      name="name"
                      placeholder="e.g. Anand Patidar"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full p-4 bg-slate-50/60 border rounded-xl text-xs font-semibold text-navy focus:outline-none focus:bg-white focus:ring-4 focus:ring-primary/5 transition-all duration-200 ${
                        formErrors.name ? "border-red-500/70 focus:ring-red-500/10" : "border-slate-100 focus:border-primary/50"
                      }`}
                    />
                    {formErrors.name && (
                      <p className="text-[11px] text-red-600 font-bold mt-1.5 flex items-center space-x-1 font-sans">
                        <AlertCircle size={12} />
                        <span>{formErrors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone-input" className="block text-[10px] font-extrabold text-navy uppercase tracking-wider mb-2">
                      Active Phone Number *
                    </label>
                    <input
                      id="phone-input"
                      type="tel"
                      name="phone"
                      placeholder="e.g. 91112 77737"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`w-full p-4 bg-slate-50/60 border rounded-xl text-xs font-semibold text-navy focus:outline-none focus:bg-white focus:ring-4 focus:ring-primary/5 transition-all duration-200 ${
                        formErrors.phone ? "border-red-500/70 focus:ring-red-500/10" : "border-slate-100 focus:border-primary/50"
                      }`}
                    />
                    {formErrors.phone && (
                      <p className="text-[11px] text-red-600 font-bold mt-1.5 flex items-center space-x-1 font-sans">
                        <AlertCircle size={12} />
                        <span>{formErrors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="date-input" className="block text-[10px] font-extrabold text-navy uppercase tracking-wider mb-2">
                    Preferred Consultation Date *
                  </label>
                  <input
                    id="date-input"
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    className={`w-full p-4 bg-slate-50/60 border rounded-xl text-xs font-semibold text-navy focus:outline-none focus:bg-white focus:ring-4 focus:ring-primary/5 transition-all duration-200 ${
                      formErrors.date ? "border-red-500/70 focus:ring-red-500/10" : "border-slate-100 focus:border-primary/50"
                    }`}
                  />
                  {formErrors.date && (
                    <p className="text-[11px] text-red-600 font-bold mt-1.5 flex items-center space-x-1 font-sans">
                      <AlertCircle size={12} />
                      <span>{formErrors.date}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="message-input" className="block text-[10px] font-extrabold text-navy uppercase tracking-wider mb-2">
                    Brief Symptoms / Concerns (Optional)
                  </label>
                  <textarea
                    id="message-input"
                    name="message"
                    rows={2}
                    placeholder="Describe any chest stress, pacemaker check logs, or past cardiograms history..."
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full p-4 bg-slate-50/60 border border-slate-100 rounded-xl text-xs font-semibold text-navy focus:outline-none focus:bg-white focus:ring-4 focus:ring-primary/5 transition-all duration-200 focus:border-primary/50"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4.5 bg-primary hover:bg-primary-dark text-white font-heavy uppercase tracking-widest rounded-xl transition-all duration-300 text-xs font-bold select-none hover:shadow-[0_12px_40px_rgba(192,57,43,0.25)] active:scale-[0.98]"
                >
                  Confirm Secure Appointment
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* APPOINTMENT BOOKING CONFIRMATION MODAL RECEIPT DETAILED VIEW */}
      {bookingReceipt && (
        <div className="fixed inset-0 bg-navy/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl relative border border-gray-100 text-navy">
            {/* Header branding slip */}
            <div className="text-center pb-6 border-b border-dashed border-gray-200 mb-6">
              <span className="p-3 bg-red-50 text-primary border border-red-100 rounded-full inline-block mb-3">
                <ShieldCheck className="w-8 h-8 text-emerald-600 animate-pulse" />
              </span>
              <h3 className="text-xl font-bold font-serif">Booking Confirmed</h3>
              <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest font-sans font-bold">
                Anant Heart Hospital Receipt
              </p>
            </div>

            {/* Receipt body detailed fields */}
            <div className="space-y-4 text-xs font-sans mb-8">
              <div className="flex justify-between items-center bg-gray-50 p-2.5 rounded-lg border border-gray-100">
                <span className="text-gray-400 font-semibold uppercase">Receipt Ticket No</span>
                <span className="font-extrabold text-primary font-mono text-sm">{bookingReceipt.ticketNo}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Patient Name</span>
                <span className="font-extrabold text-navy text-right">{bookingReceipt.name}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Assigned Expert</span>
                <span className="font-extrabold text-navy font-serif text-right">{bookingReceipt.doctorName}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Scheduled Date</span>
                <span className="font-extrabold text-navy text-right">{bookingReceipt.date}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Contact Telephone</span>
                <span className="font-extrabold text-navy text-right">{bookingReceipt.phone}</span>
              </div>
            </div>

            <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl text-center text-xs text-emerald-800 leading-relaxed font-sans font-semibold mb-6">
              🎉 Please present this ticket code (or your registered phone number) at the reception desk upon arrival.
            </div>

            <div className="flex space-x-3">
              <button 
                onClick={() => setBookingReceipt(null)}
                className="flex-1 py-3 bg-primary hover:bg-primary-dark text-white rounded-xl text-sm font-bold tracking-wide transition-colors"
              >
                Okay, I Have Saved This
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FREQUENTLY ASKED QUESTIONS SECTION */}
      <section className="py-20 md:py-28 bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block py-1 px-3 bg-red-50 text-primary border border-red-100 rounded-full text-xs font-black tracking-wider uppercase mb-3">
              Diagnostic Guidance
            </span>
            <h2 className="text-3xl md:text-4.xl font-extrabold tracking-tight text-navy font-serif">
              Frequently Asked Questions
            </h2>
            <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="space-y-4">
            {FAQS_DATA.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div 
                  key={index}
                  className="bg-gray-50 border border-gray-200/60 rounded-2xl overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    className="w-full text-left p-6 flex justify-between items-center text-navy hover:text-primary transition-colors focus:outline-none"
                  >
                    <span className="text-sm md:text-base font-bold font-sans pr-4 leading-snug flex items-center space-x-2">
                      <HelpCircle className="w-4 h-4 text-primary flex-shrink-0" />
                      <span>{faq.question}</span>
                    </span>
                    <ChevronDown className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-300 ${isOpen ? "transform rotate-180 text-primary" : ""}`} />
                  </button>

                  <div 
                    className={`transition-all duration-300 ease-in-out overflow-hidden ${
                      isOpen ? "max-h-[300px] border-t border-gray-200/50" : "max-h-0"
                    }`}
                  >
                    <div className="p-6 text-sm text-gray-600 leading-relaxed font-sans bg-white">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
