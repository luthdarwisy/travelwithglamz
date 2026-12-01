import React, { useState, useEffect } from 'react';
import { X, Check, Send, Sparkles, MessageCircle } from 'lucide-react';
import { EnquiryFormData } from '../../types/travel';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialJourneyTitle?: string;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({
  isOpen,
  onClose,
  initialJourneyTitle,
}) => {
  const [formData, setFormData] = useState<EnquiryFormData>({
    fullName: '',
    email: '',
    phone: '',
    journeyType: initialJourneyTitle || 'Umrah — A Journey to the Holy Cities',
    travelMonth: 'November 2026',
    guestsCount: 2,
    specialRequests: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  // Synchronize journey title when prop updates or modal opens
  useEffect(() => {
    if (initialJourneyTitle) {
      if (initialJourneyTitle.includes('Umrah')) {
        setFormData((prev) => ({ ...prev, journeyType: 'Umrah — A Journey to the Holy Cities' }));
      } else if (initialJourneyTitle.includes('Aqsa')) {
        setFormData((prev) => ({ ...prev, journeyType: 'Al-Aqsa — A Journey Through History' }));
      } else if (initialJourneyTitle.includes('Jordan')) {
        setFormData((prev) => ({ ...prev, journeyType: 'Jordan — Land of the Prophets' }));
      } else if (initialJourneyTitle.includes('Petra')) {
        setFormData((prev) => ({ ...prev, journeyType: 'Petra — A Timeless Wonder' }));
      } else {
        setFormData((prev) => ({ ...prev, journeyType: initialJourneyTitle }));
      }
    }
  }, [initialJourneyTitle, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const whatsappMessage = encodeURIComponent(
    `Assalamu Alaikum TravelWithGlamz,\n\nI have submitted an enquiry:\n• Full Name: ${formData.fullName || 'Guest'}\n• Selected Experience: ${formData.journeyType}\n• Email: ${formData.email || 'N/A'}\n• Phone: ${formData.phone || 'N/A'}\n• Estimated Pilgrims: ${formData.guestsCount}\n• Preferred Month: ${formData.travelMonth}\n${formData.specialRequests ? `• Special Requests: ${formData.specialRequests}` : ''}`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div
        className="relative w-full max-w-xl bg-[#070d18] border border-amber-300/30 rounded-3xl p-6 md:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.85)] max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/5 border border-white/10 text-white/70 hover:text-white hover:border-white/30 flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        {isSubmitted ? (
          <div className="text-center py-6 sm:py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-amber-400/20 border border-amber-300/50 flex items-center justify-center mx-auto text-amber-300">
              <Check className="w-8 h-8" />
            </div>
            <h3 className="font-editorial text-3xl text-white">
              Journey Request Received
            </h3>
            <p className="text-sm text-white/80 max-w-sm mx-auto leading-relaxed">
              Thank you, <span className="text-amber-300 font-medium">{formData.fullName || 'esteemed guest'}</span>. Your enquiry for <span className="text-white font-medium">{formData.journeyType}</span> has been received.
            </p>
            <p className="text-xs text-white/60 max-w-sm mx-auto leading-relaxed">
              Our Singapore concierge desk will contact you via WhatsApp and email within 12 hours with a bespoke itinerary proposal.
            </p>

            <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={`https://wa.me/6592702003?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 rounded-full bg-gradient-to-r from-amber-200 via-amber-300 to-amber-200 text-black text-xs uppercase tracking-widest font-medium inline-flex items-center justify-center gap-2 shadow-lg hover:brightness-105 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Confirm on WhatsApp Now</span>
              </a>

              <button
                onClick={() => {
                  setIsSubmitted(false);
                  onClose();
                }}
                className="w-full sm:w-auto px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs uppercase tracking-widest font-medium transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-amber-300/80 mb-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Bespoke Travel Consultation</span>
            </div>
            <h3 className="font-editorial text-3xl text-white font-medium mb-2">
              Plan Your Sacred Journey
            </h3>
            <p className="text-xs text-white/60 mb-6 leading-relaxed">
              Tell us your vision for your sacred pilgrimage or cultural discovery. We tailor each element with unmatched care.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-mono tracking-wider uppercase text-white/70 mb-1">
                  Selected Experience
                </label>
                <select
                  value={formData.journeyType}
                  onChange={(e) => setFormData({ ...formData, journeyType: e.target.value })}
                  className="w-full bg-black/40 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:border-amber-300 focus:outline-none transition-colors"
                >
                  <option value="Umrah — A Journey to the Holy Cities">Umrah — A Journey to the Holy Cities (Makkah & Madinah)</option>
                  <option value="Al-Aqsa — A Journey Through History">Al-Aqsa — A Journey Through History (Jordan, Petra & Jerusalem)</option>
                  <option value="Jordan — Land of the Prophets">Jordan — Land of the Prophets</option>
                  <option value="Petra — A Timeless Wonder">Petra — A Timeless Wonder</option>
                  <option value="Customized Sacred Pilgrimage">Customized Sacred Pilgrimage</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono tracking-wider uppercase text-white/70 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Nurul Huda"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-black/40 border border-white/15 rounded-xl px-4 py-2 text-sm text-white placeholder-white/30 focus:border-amber-300 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono tracking-wider uppercase text-white/70 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="guest@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-black/40 border border-white/15 rounded-xl px-4 py-2 text-sm text-white placeholder-white/30 focus:border-amber-300 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono tracking-wider uppercase text-white/70 mb-1">
                    WhatsApp / Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+65 9123 4567"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-black/40 border border-white/15 rounded-xl px-4 py-2 text-sm text-white placeholder-white/30 focus:border-amber-300 focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono tracking-wider uppercase text-white/70 mb-1">
                    Estimated Pilgrims
                  </label>
                  <select
                    value={formData.guestsCount}
                    onChange={(e) => setFormData({ ...formData, guestsCount: Number(e.target.value) })}
                    className="w-full bg-black/40 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:border-amber-300 focus:outline-none transition-colors"
                  >
                    <option value={1}>1 Pilgrim (Solo)</option>
                    <option value={2}>2 Pilgrims (Couple)</option>
                    <option value={4}>3–5 Pilgrims (Family)</option>
                    <option value={8}>6+ Pilgrims (Private Group)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono tracking-wider uppercase text-white/70 mb-1">
                  Specific Requests (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Haram-facing room preferences, wheelchair assistance, preferred airlines..."
                  value={formData.specialRequests}
                  onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                  className="w-full bg-black/40 border border-white/15 rounded-xl px-4 py-2 text-sm text-white placeholder-white/30 focus:border-amber-300 focus:outline-none transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-3.5 rounded-full bg-gradient-to-r from-amber-200 via-amber-300 to-amber-200 text-black font-medium text-xs tracking-widest uppercase hover:brightness-105 transition-all flex items-center justify-center gap-2 shadow-lg cursor-pointer"
              >
                <span>Request Itinerary & Consultation</span>
                <Send className="w-3.5 h-3.5" />
              </button>

              {/* Direct WhatsApp Concierge Quick Touchpoint */}
              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/70">
                <span className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4 text-amber-300 shrink-0" />
                  Prefer direct messaging?
                </span>
                <a
                  href={`https://wa.me/6592702003?text=${encodeURIComponent(
                    `Assalamualaikum, I'm interested in travelling with TravelWithGlamz. Could you share details on ${formData.journeyType}?`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-200 hover:text-white underline underline-offset-2 transition-colors font-medium"
                >
                  Chat with Concierge (+65 9270 2003) &rarr;
                </a>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
