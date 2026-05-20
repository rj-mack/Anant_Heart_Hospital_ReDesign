import { useState } from "react";
import { 
  MapPin, Phone, Mail, Clock, ShieldCheck, Heart, Facebook, Star, CheckCircle, ArrowUp, ArrowRight
} from "lucide-react";
import { GALLERY_DATA, TESTIMONIALS_DATA } from "../data";

export default function FooterMap() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Patient Care", "Diagnostics", "Facilities", "Consultation", "Hospital"];

  const filteredGallery = activeCategory === "All"
    ? GALLERY_DATA
    : GALLERY_DATA.filter(item => item.category === activeCategory);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="w-full">
      {/* GALLERY SECTION */}
      <section id="gallery" className="py-20 md:py-28 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block py-1 px-3 bg-red-50 text-primary border border-red-100 rounded-full text-xs font-black tracking-wider uppercase mb-3">
              Hospital Spaces
            </span>
            <h2 className="text-3xl md:text-4.5xl font-extrabold tracking-tight text-navy font-serif">
              Anant Heart Hospital Gallery
            </h2>
            <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
            <p className="text-gray-500 text-sm md:text-base mt-4 font-sans font-medium">
              Take an interactive visual tour of our sanitized ICU wards, diagnostic rooms, and digital Cath Labs.
            </p>
          </div>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-10 select-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4.5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-primary text-white shadow-md shadow-red-500/15"
                    : "bg-white text-navy-light border border-gray-200/80 hover:bg-red-50 hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredGallery.map((item) => (
              <div 
                key={item.id} 
                className="group relative bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
              >
                <div className="overflow-hidden aspect-video relative bg-gray-100">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      // Fallback if image fails
                      (e.target as HTMLImageElement).src = `https://placehold.co/600x400/C0392B/FFFFFF?text=${encodeURIComponent(item.title)}`;
                    }}
                    referrerPolicy="no-referrer"
                  />
                  {/* Category Chip Overlay */}
                  <span className="absolute top-4 left-4 bg-navy/85 backdrop-blur-xs text-white text-[9px] uppercase font-black tracking-wider px-3 py-1 rounded-md">
                    {item.category}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-sm font-bold text-navy font-sans tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-[10px] uppercase font-extrabold text-primary-light mt-1">Verified Clinical Facility</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: PATIENT TESTIMONIALS */}
      <section className="py-20 md:py-28 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block py-1 px-3 bg-red-50 text-primary border border-red-100 rounded-full text-xs font-black tracking-wider uppercase mb-3">
              Patient Experiences
            </span>
            <h2 className="text-3xl md:text-4.5xl font-extrabold tracking-tight text-navy font-serif">
              What Our Patients Say
            </h2>
            <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
            <p className="text-gray-500 text-sm md:text-base mt-4 font-sans font-medium">
              Read real-life testimonials of recovery, survival, and continuous health maintenance in Bhopal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TESTIMONIALS_DATA.slice(0, 3).map((testi) => (
              <div 
                key={testi.id}
                className="bg-gray-50 rounded-2xl p-8 border border-gray-200/50 relative flex flex-col justify-between hover:bg-white hover:border-red-100/60 hover:shadow-xl transition-all duration-300"
              >
                {/* Visual quote icon on decoration aspect */}
                <span className="absolute top-6 right-6 text-red-200 opacity-40 font-serif text-5.5xl leading-none font-normal">
                  “
                </span>

                <div>
                  {/* Star Rating display */}
                  <div className="flex items-center space-x-1.5 mb-5 text-amber-500">
                    {[...Array(testi.rating)].map((_, i) => (
                      <Star key={i} size={15} fill="currentColor" />
                    ))}
                  </div>

                  <p className="text-gray-600 text-[13.5px] leading-relaxed mb-6 italic font-medium font-sans">
                    &quot;{testi.text}&quot;
                  </p>
                </div>

                <div className="pt-5 border-t border-gray-200/50 flex flex-col">
                  <h4 className="text-sm font-black text-navy font-sans mb-0.5">
                    {testi.name}
                  </h4>
                  <div className="flex items-center justify-between text-[11px] text-gray-400 font-bold">
                    <span>{testi.relationship}</span>
                    <span className="text-primary-light italic">{testi.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: LOCATION & MAP BAR */}
      <section id="contact" className="py-20 md:py-28 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-block py-1 px-3 bg-red-50 text-primary border border-red-100 rounded-full text-xs font-black tracking-wider uppercase mb-3">
              Visit Hospital Location
            </span>
            <h2 className="text-3xl md:text-4.5xl font-extrabold tracking-tight text-navy font-serif">
              Find Us In Bhopal
            </h2>
            <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
            <p className="text-gray-500 text-sm md:text-base mt-4 font-sans font-medium">
              We are located at Jawahar Chowk with rapid transportation access from Habibganj and old Bhopal.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Embedded Google Maps container */}
            <div className="lg:col-span-7 bg-white rounded-3xl overflow-hidden border border-gray-200 shadow-md min-h-[350px] md:min-h-[450px] relative">
              <iframe
                title="Anant Heart Hospital Google Map location"
                src="https://maps.google.com/maps?q=MIG%2037%20Old%20MLA%20Quarters%20Jawahar%20Chowk%20Bhopal%20Madhya%20Pradesh%20462003&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                className="absolute inset-0 border-0"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

            {/* Sidebar quick coordinates details */}
            <div className="lg:col-span-5 bg-navy text-white rounded-3xl p-8 md:p-10 shadow-lg flex flex-col justify-between border border-navy-light">
              <div>
                <span className="inline-block py-1 px-3.5 bg-red-800/40 border border-primary/30 rounded text-[9px] text-primary-light font-bold uppercase tracking-wider mb-6">
                  Emergency Desk Info Card
                </span>
                
                <h3 className="text-2xl font-bold font-serif mb-6 leading-tight text-white">Anant Heart Hospital</h3>
                
                <div className="space-y-6 text-sm font-sans">
                  <div className="flex items-start space-x-4">
                    <span className="p-2.5 bg-navy-light text-primary-light rounded-lg mt-0.5">
                      <MapPin size={18} />
                    </span>
                    <div>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Postal Location</p>
                      <p className="text-gray-200 mt-1 leading-relaxed">
                        MIG 37 Old MLA Quarters, Jawahar Chowk, Bhopal, Madhya Pradesh 462003, India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <span className="p-2.5 bg-navy-light text-primary-light rounded-lg mt-0.5">
                      <Phone size={18} />
                    </span>
                    <div>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Telephone Helplines</p>
                      <p className="text-gray-200 mt-1 font-bold">+91 91112 77737</p>
                      <p className="text-gray-300 font-bold">0755-4858520</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <span className="p-2.5 bg-navy-light text-primary-light rounded-lg mt-0.5">
                      <Mail size={18} />
                    </span>
                    <div>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Official Email</p>
                      <p className="text-gray-200 mt-1">info@anantheart.com</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-800 flex items-center justify-between text-xs">
                <div>
                  <p className="text-gray-400 font-extrabold uppercase text-[10px]">Accreditation Badge</p>
                  <p className="text-white font-bold mt-0.5">NABH Pre-Accredited</p>
                </div>
                <a 
                  href="https://www.facebook.com/profile.php?id=100083455446363"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 bg-navy-light hover:bg-[#3b5998] text-white rounded-full transition-colors flex items-center justify-center border border-gray-800"
                  aria-label="Visit Anant Heart Hospital Facebook profile"
                >
                  <Facebook size={16} />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 11: FOOTER COLUMN ROWS */}
      <footer className="bg-navy text-gray-300 pt-16 pb-8 border-t border-navy-light relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-12">
            
            {/* Column 1: Hospital profile details */}
            <div className="lg:col-span-4 flex flex-col space-y-4">
              <a href="#home" className="flex items-center space-x-2">
                <span className="bg-red-50 text-primary p-2 rounded-xl flex items-center justify-center">
                  <Heart className="w-5 h-5 text-primary" fill="currentColor" />
                </span>
                <span className="text-lg md:text-xl font-bold tracking-tight text-white font-serif">
                  Anant <span className="text-primary-light">Heart Hospital</span>
                </span>
              </a>
              <p className="text-xs text-gray-400 font-sans leading-relaxed">
                Bhopal&apos;s accredited coronary super-specialty clinic. Committed to world-class diagnosis, permanent pacing therapies, and radial primary angioplasties 24x7.
              </p>
              
              <div className="pt-3 flex flex-col space-y-2 text-xs font-sans">
                <span className="inline-flex items-center space-x-2 py-1.5 px-3 bg-red-950 border border-primary/30 rounded-lg text-red-200.">
                  <ShieldCheck className="w-4 h-4 text-primary-light" />
                  <span className="font-bold">Accredited NABH Pre-Accredited Level</span>
                </span>
              </div>
            </div>

            {/* Column 2: Navigation link lists */}
            <div className="lg:col-span-2.5 flex flex-col space-y-4 font-sans text-xs">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-serif pb-1 border-b border-gray-800 w-12">
                Links
              </h4>
              <ul className="space-y-2.5">
                <li><a href="#home" className="hover:text-primary-light transition-colors flex items-center"><CheckCircle size={10} className="mr-1.5 text-primary-light" /> Home</a></li>
                <li><a href="#about" className="hover:text-primary-light transition-colors flex items-center"><CheckCircle size={10} className="mr-1.5 text-primary-light" /> About Us</a></li>
                <li><a href="#services" className="hover:text-primary-light transition-colors flex items-center"><CheckCircle size={10} className="mr-1.5 text-primary-light" /> Our Services</a></li>
                <li><a href="#facilities" className="hover:text-primary-light transition-colors flex items-center"><CheckCircle size={10} className="mr-1.5 text-primary-light" /> Facilities</a></li>
                <li><a href="#doctors" className="hover:text-primary-light transition-colors flex items-center"><CheckCircle size={10} className="mr-1.5 text-primary-light" /> Our Doctors</a></li>
                <li><a href="#gallery" className="hover:text-primary-light transition-colors flex items-center"><CheckCircle size={10} className="mr-1.5 text-primary-light" /> Visual Gallery</a></li>
                <li><a href="#contact" className="hover:text-primary-light transition-colors flex items-center"><CheckCircle size={10} className="mr-1.5 text-primary-light" /> Contact Us</a></li>
              </ul>
            </div>

            {/* Column 3: Diagnostic quick actions */}
            <div className="lg:col-span-3 flex flex-col space-y-4 font-sans text-xs">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-serif pb-1 border-b border-gray-800 w-16">
                Services
              </h4>
              <ul className="space-y-2.5 text-gray-400">
                <li><a href="#services" className="hover:text-white transition-colors">Interventional Cardiology</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Heart Disease Treatment</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Hypertension Monitoring</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Arrhythmia Management</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Nuclear Cardiac Diagnostics</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">24/7 Red-Line Emergency</a></li>
              </ul>
            </div>

            {/* Column 4: Contact details block */}
            <div className="lg:col-span-2.5 flex flex-col space-y-4 font-sans text-xs text-gray-400">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-serif pb-1 border-b border-gray-800 w-16">
                Contact
              </h4>
              <p className="leading-relaxed">
                MIG 37 Old MLA Quarters, Jawahar Chowk, Bhopal, MP 462003, India
              </p>
              <div className="space-y-1.5">
                <a href="tel:+919111277737" className="block text-white hover:text-primary-light font-bold">
                  📞 +91 91112 77737
                </a>
                <span className="block text-gray-400">0755-4858520</span>
              </div>
              <div>
                <a href="mailto:info@anantheart.com" className="block text-white hover:text-primary-light">
                  ✉️ info@anantheart.com
                </a>
              </div>
            </div>

          </div>

          {/* Legal bottom copyright layout */}
          <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-xs text-gray-500 font-sans">
            <p className="text-center md:text-left">
              © 2026 Anant Heart Hospital. All Rights Reserved. | Designed with Medical Trust in Bhopal.
            </p>
            <div className="flex space-x-4">
              <a href="#home" className="hover:text-gray-300">Privacy Policy</a>
              <span>|</span>
              <a href="#home" className="hover:text-gray-300">Sitemap</a>
              <span>|</span>
              <button 
                onClick={scrollToTop} 
                className="hover:text-white flex items-center space-x-1 focus:outline-none"
                aria-label="Scroll back to top"
              >
                <span>Back to Top</span>
                <ArrowUp size={12} className="animate-bounce" />
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
