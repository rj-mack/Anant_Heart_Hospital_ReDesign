/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from "./components/Header";
import ClinicalServices from "./components/ClinicalServices";
import AppointmentDoctor from "./components/AppointmentDoctor";
import FooterMap from "./components/FooterMap";
import WhatsAppButton from "./components/WhatsAppButton";
import { Heart, Activity, Phone, ArrowUpRight, Award, MapPin, ShieldCheck } from "lucide-react";

export default function App() {
  return (
    <div id="home" className="min-h-screen flex flex-col font-sans antialiased text-navy">
      {/* Sticky Top Header Navigation */}
      <Header />

      <main className="flex-grow pt-0 md:pt-4">
        {/* SECTION 1: HERO SECTION */}
        <section className="relative min-h-[100vh] flex items-center justify-center bg-gradient-to-tr from-navy via-navy-light to-red-950 text-white overflow-hidden py-24 md:py-32">
          {/* Ambient Design Wave background grids */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(192,57,43,0.15),transparent)] pointer-events-none"></div>
          
          {/* Simulated Heartbeat CSS grid background for an extraordinary cardiac aesthetic */}
          <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>

          <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Left: Headlines & CTA actions */}
            <div className="lg:col-span-7 flex flex-col items-start pr-0 xl:pr-10 select-none">
              
              <span className="inline-flex items-center space-x-2 py-1.5 px-3 bg-white/10 backdrop-blur-md rounded-full border border-white/15 text-xs text-red-200 uppercase font-black tracking-widest mb-6 animate-float">
                <Heart size={12} className="text-primary-light animate-pulse" fill="currentColor" />
                <span>Super-Specialty Cardiac Care</span>
              </span>

              <h1 className="text-4xl sm:text-5.5xl lg:text-6.5xl font-extrabold tracking-tight leading-tight font-serif text-white mb-6">
                Exclusive Heart Care <br />
                <span className="text-primary-light italic font-normal">for Everyone</span>
              </h1>

              <p className="text-base sm:text-lg text-gray-300 leading-relaxed max-w-2xl mb-8 font-sans font-medium">
                Anant Heart Hospital is Bhopal&apos;s most trusted cardiac hospital with 5 expert cardiologists & 20,000+ happy, fully recovered patients. Providing exceptional cardiovascular clinical standards 24/7.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
                <a
                  href="#appointment-section"
                  className="px-8 py-4 bg-primary hover:bg-primary-dark text-white rounded-xl text-center font-extrabold tracking-wide text-sm transition-all duration-300 shadow-xl shadow-red-500/10 hover:shadow-red-500/20 active:scale-[0.98] flex items-center justify-center space-x-2"
                >
                  <span>Book Consultation slot</span>
                  <ArrowUpRight size={14} />
                </a>
                
                <a
                  href="tel:+919111277737"
                  className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white rounded-xl text-center font-bold tracking-wide text-sm transition-colors border border-white/20 flex items-center justify-center space-x-2.5 active:scale-[0.98]"
                >
                  <span className="w-2.5 h-2.5 bg-red-500 rounded-full animate-heart-pulse"></span>
                  <span>Emergency: +91 91112 77737</span>
                </a>
              </div>

              {/* Stat Badges Floating Row below heading */}
              <div className="mt-12 md:mt-16 pt-8 border-t border-white/10 w-full flex flex-wrap gap-4 md:gap-6 font-sans">
                <div className="flex items-center space-x-3.5 px-4 py-2.5 bg-white/5 border border-white/10 rounded-2xl">
                  <span className="text-primary-light font-black text-xl tracking-tight">20K+</span>
                  <span className="text-gray-400 text-[11px] font-bold uppercase tracking-wider leading-tight">
                    Happy <br /> Patients
                  </span>
                </div>
                <div className="flex items-center space-x-3.5 px-4 py-2.5 bg-white/5 border border-white/10 rounded-2xl">
                  <span className="text-primary-light font-black text-xl tracking-tight">5</span>
                  <span className="text-gray-400 text-[11px] font-bold uppercase tracking-wider leading-tight">
                    Expert <br /> Cardiologists
                  </span>
                </div>
                <div className="flex items-center space-x-3.5 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl">
                  <span className="text-primary-light font-black text-xl tracking-tight font-serif">2K+</span>
                  <span className="text-gray-400 text-[11px] font-bold uppercase tracking-wider leading-tight">
                    Procedures <br /> Performed
                  </span>
                </div>
              </div>

            </div>

            {/* Hero Right side graphics: Incredibly polished, state-of-the-art interactive live cardiac monitor dashboard */}
            <div className="lg:col-span-5 hidden lg:block relative select-none z-10">
              <div className="relative w-full max-w-[440px] mx-auto">
                
                {/* Visual ambient glowing pulse background element */}
                <div className="absolute -inset-1 rounded-[32px] bg-gradient-to-r from-red-600 to-red-950 opacity-20 blur-2xl animate-pulse"></div>
                
                {/* Main Glassmorphic Cardiac Console */}
                <div className="relative bg-navy/90 border border-white/10 backdrop-blur-xl rounded-[32px] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.3)] overflow-hidden">
                  
                  {/* Glowing header bar */}
                  <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                    <div className="flex items-center space-x-2.5">
                      <span className="relative flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
                      </span>
                      <p className="text-[10px] text-gray-400 font-extrabold tracking-widest uppercase font-mono">
                        ANANT LIVE MONITOR
                      </p>
                    </div>
                    <span className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-[9px] text-emerald-300 font-extrabold uppercase tracking-widest font-mono">
                      ECG STABLE
                    </span>
                  </div>

                  {/* Vitals Display grid */}
                  <div className="grid grid-cols-3 gap-3 mb-5">
                    <div className="bg-white/5 border border-white/5 rounded-2xl p-3 text-center">
                      <p className="text-[9px] text-gray-400 font-extrabold uppercase tracking-wide">BPM RATE</p>
                      <div className="flex items-baseline justify-center space-x-1 mt-1">
                        <span className="text-2xl font-black text-red-400 tracking-tight font-mono animate-pulse">74</span>
                        <Heart size={10} className="text-red-500 animate-heart-pulse inline" fill="currentColor" />
                      </div>
                    </div>
                    
                    <div className="bg-white/5 border border-white/5 rounded-2xl p-3 text-center">
                      <p className="text-[9px] text-gray-400 font-extrabold uppercase tracking-wide">OXYGEN SpO₂</p>
                      <div className="flex items-baseline justify-center space-x-0.5 mt-1">
                        <span className="text-2xl font-black text-blue-400 tracking-tight font-mono">99</span>
                        <span className="text-[10px] text-blue-300 font-bold">%</span>
                      </div>
                    </div>

                    <div className="bg-white/5 border border-white/5 rounded-2xl p-3 text-center">
                      <p className="text-[9px] text-gray-400 font-extrabold uppercase tracking-wide">SYS / DIA</p>
                      <div className="mt-1">
                        <span className="text-md font-black text-emerald-400 tracking-tight font-mono">118/76</span>
                      </div>
                    </div>
                  </div>

                  {/* Stunning Animated Cardiogram Graph Canvas Simulation with beautiful clean vector math */}
                  <div className="bg-black/40 rounded-2xl p-4 border border-white/5 h-28 relative flex items-center overflow-hidden">
                    <div className="absolute inset-0 opacity-[0.1] bg-[linear-gradient(to_right,#ef4444_1px,transparent_1px),linear-gradient(to_bottom,#ef4444_1px,transparent_1px)] bg-[size:10px_10px] pointer-events-none"></div>
                    
                    {/* Pulsing Target Grid Line Graphic representing realistic medical device output */}
                    <svg className="w-full h-full text-red-500/80 drop-shadow-[0_0_8px_rgba(239,68,68,0.7)]" viewBox="0 0 100 40" preserveAspectRatio="none">
                      <path 
                        d="M0 20 L20 20 L24 20 L27 12 L30 26 L33 20 L37 20 L40 20 L42 20 L44 5 L47 35 L50 20 L53 20 L57 20 L61 20 L64 20 L67 15 L70 24 L73 20 L77 20 L80 20 L82 20 L84 5 L87 35 L90 20 L100 20" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="1.2" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                        className="animate-pulse"
                      />
                    </svg>

                    {/* Laser sweep overlay reflection */}
                    <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 animate-float pointer-events-none"></div>
                  </div>

                  {/* Informational Lower Call Assist Info */}
                  <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <h4 className="text-white text-xs font-bold font-serif flex items-center space-x-1.5">
                        <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span>
                        <span>Emergency Active Ward</span>
                      </h4>
                      <p className="text-[10px] text-gray-400 inline-block font-medium mt-0.5">
                        Standby Cath Lab team is prepared 24 hours.
                      </p>
                    </div>
                    
                    {/* Action link */}
                    <a
                      href="#appointment-section"
                      className="p-2 bg-red-600 hover:bg-red-700 text-white rounded-xl transition-all duration-300"
                      aria-label="Contact Emergency Desk"
                    >
                      <ArrowUpRight size={14} />
                    </a>
                  </div>

                </div>

                {/* Floating Micro-Card 1: NABH Accreditation Badge */}
                <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-3 border border-gray-100 shadow-xl flex items-center space-x-2.5 max-w-[190px] animate-float">
                  <span className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                    <ShieldCheck size={18} />
                  </span>
                  <div>
                    <h5 className="text-[10px] font-black tracking-wider text-navy uppercase leading-tight">Accreditation</h5>
                    <p className="text-[11px] font-bold text-gray-500 leading-tight">NABH Pre-Accredited</p>
                  </div>
                </div>

                {/* Floating Micro-Card 2: Response Timing badge */}
                <div className="absolute -top-4 -right-4 bg-white rounded-2xl p-3 border border-gray-100 shadow-xl flex items-center space-x-2.5 max-w-[180px] hover:scale-105 transition-transform duration-300">
                  <span className="p-2 bg-red-50 text-primary rounded-lg">
                    <Activity size={18} className="animate-heart-pulse" />
                  </span>
                  <div>
                    <h5 className="text-[10px] font-black tracking-wider text-navy uppercase leading-tight">Response Time</h5>
                    <p className="text-[11px] font-bold text-gray-500 leading-tight">Under 5 Minutes</p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </section>

        {/* SECTION 2-4: Clinical Services & Facilities */}
        <ClinicalServices />

        {/* SECTION 5-7: Doctors & Scheduling Consultations */}
        <AppointmentDoctor />

        {/* SECTION 9-11: Gallery, Interactive Feedbacks, Maps & Footing Links */}
        <FooterMap />
      </main>

      {/* Floating Interactive WhatsApp Operator Support on Right-Center */}
      <WhatsAppButton />
    </div>
  );
}
