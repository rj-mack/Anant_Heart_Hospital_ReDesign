import React, { useState } from "react";
import { MessageSquare, X, Send, Heart, ShieldCheck } from "lucide-react";

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState("");

  const phoneNumber = "919111277737";
  const defaultText = "Hello Anant Heart Hospital, I would like to consult with a cardiologist.";

  const handleOpenChat = () => {
    const textToSend = encodeURIComponent(customMsg.trim() || defaultText);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${textToSend}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const handleQuickPreFill = (text: string) => {
    setCustomMsg(text);
  };

  return (
    <div className="fixed right-0 top-[60%] -translate-y-1/2 z-50 flex flex-col items-end font-sans select-none">
      
      {/* Floating Expandable Mini Panel */}
      {isOpen && (
        <div className="bg-white rounded-3xl shadow-2xl border border-emerald-100 w-[290px] md:w-[320px] overflow-hidden mb-3.5 mr-4 transition-all duration-300 animate-slideUp text-navy">
          {/* Active Chat Header */}
          <div className="bg-[#075E54] p-5 text-white relative">
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-emerald-100 hover:text-white hover:bg-white/10 p-1.5 rounded-lg transition-colors"
              aria-label="Close Whatsapp Box"
            >
              <X size={16} />
            </button>
            <div className="flex items-center space-x-3">
              <div className="relative">
                <span className="w-10 h-10 bg-white/25 rounded-full flex items-center justify-center font-bold text-lg">
                  🫀
                </span>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-[#075E54] rounded-full animate-pulse"></span>
              </div>
              <div>
                <h4 className="font-serif font-bold text-sm leading-tight text-white flex items-center space-x-1">
                  <span>Anant Heart Desk</span>
                </h4>
                <p className="text-[10px] text-emerald-100 font-semibold tracking-wide">
                  Typically replies in under 5 minutes
                </p>
              </div>
            </div>
          </div>

          {/* Chat Bubble Body */}
          <div className="p-5 bg-[#ECE5DD] space-y-4 max-h-[300px] overflow-y-auto scrollbar-hide">
            <div className="bg-white rounded-2xl p-3.5 shadow-sm text-xs leading-relaxed max-w-[85%] relative rounded-tl-none">
              <span className="absolute top-0 left-0 -ml-1 text-white">◀</span>
              <p className="font-semibold text-gray-700">
                Namaste! 🙏
              </p>
              <p className="text-gray-600 mt-1">
                How can we support your heart health today? Choose an inquiry option below or type a message.
              </p>
            </div>

            {/* Predefined Quick Buttons */}
            <div className="flex flex-col space-y-2 pt-2">
              <button
                onClick={() => handleQuickPreFill("I want to book an Echo/ECG diagnostic test.")}
                className="w-full text-left p-2.5 bg-white hover:bg-emerald-50 text-emerald-850 border border-emerald-100 text-[11px] font-bold rounded-xl transition-all"
              >
                🩺 Book Echo / ECG Diagnostics
              </button>
              <button
                onClick={() => handleQuickPreFill("What are the timings of Dr. Vikas Goyal today?")}
                className="w-full text-left p-2.5 bg-white hover:bg-emerald-50 text-emerald-850 border border-emerald-100 text-[11px] font-bold rounded-xl transition-all"
              >
                📅 Doctor Consultation Timings
              </button>
              <button
                onClick={() => handleQuickPreFill("Need urgent help regarding cardiac symptoms.")}
                className="w-full text-left p-2.5 bg-white hover:bg-red-50 text-red-900 border border-red-100 text-[11px] font-bold rounded-xl transition-all"
              >
                🚨 Emergency Cardiac Helpline
              </button>
            </div>
          </div>

          {/* Typing Action Bar */}
          <div className="p-3 bg-white border-t border-gray-100 flex items-center space-x-2">
            <input 
              type="text"
              placeholder="Type message here..."
              value={customMsg}
              onChange={(e) => setCustomMsg(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleOpenChat();
                }
              }}
              className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-gray-700"
            />
            <button
              onClick={handleOpenChat}
              className="p-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl transition-colors active:scale-95"
              aria-label="Send to WhatsApp"
            >
              <Send size={14} />
            </button>
          </div>

          {/* Verification Badge */}
          <div className="bg-gray-50 py-1.5 px-3 border-t border-gray-100 flex items-center justify-center space-x-1.5 text-[9px] font-bold text-gray-400 uppercase">
            <ShieldCheck size={11} className="text-emerald-500" />
            <span>Official Secure Assistant</span>
          </div>
        </div>
      )}

      {/* Floating Trigger Button (Right Center Sticky) */}
      <div className="flex items-center">
        {/* Hover Label Hint (Hidden on tiny mobiles) */}
        {!isOpen && (
          <button
            onClick={() => setIsOpen(true)}
            className="hidden sm:inline-flex items-center space-x-2 bg-white/95 text-navy hover:text-emerald-600 font-bold text-[11px] uppercase tracking-wider py-2.5 px-4 shadow-xl border border-emerald-100 rounded-l-2xl -mr-1 pr-6 hover:shadow-emerald-500/5 transition-all"
          >
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></span>
            <span>WhatsApp Support</span>
          </button>
        )}

        {/* Major WhatsApp Circular Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`flex items-center justify-center p-3.5 md:p-4 shadow-2xl transition-all duration-300 mr-4 ${
            isOpen 
              ? "bg-red-500 hover:bg-red-600 text-white rounded-2xl rotate-90" 
              : "bg-[#25D366] hover:bg-[#128C7E] text-white rounded-full hover:scale-107 active:scale-95 ring-4 ring-emerald-500/15"
          }`}
          aria-label="WhatsApp Chat Operator"
        >
          {isOpen ? (
            <X size={20} className="md:w-6 md:h-6" />
          ) : (
            <div className="relative">
              {/* Pulsing ring */}
              <span className="absolute -inset-1.5 rounded-full bg-emerald-400 opacity-20 animate-ping"></span>
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                viewBox="0 0 448 512" 
                className="w-5 h-5 md:w-6 md:h-6 fill-current"
              >
                <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L3 480l117.7-30.9c32.4 17.7 68.9 27 106.2 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
              </svg>
            </div>
          )}
        </button>
      </div>

    </div>
  );
}
