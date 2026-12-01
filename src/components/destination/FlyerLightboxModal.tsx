import React, { useEffect, useState } from 'react';
import { X, MessageCircle, ExternalLink } from 'lucide-react';
import { TravelPackage, PricingTier } from '../../types/package';
import { buildPackageWhatsAppUrl, formatWhatsAppNumberDisplay } from '../../services/packageService';

interface FlyerLightboxModalProps {
  isOpen: boolean;
  packageData: TravelPackage | null;
  selectedTier?: PricingTier;
  onClose: () => void;
}

export const FlyerLightboxModal: React.FC<FlyerLightboxModalProps> = ({
  isOpen,
  packageData,
  selectedTier,
  onClose,
}) => {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [packageData?.flyerImage, isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !packageData || !packageData.flyerImage) return null;

  const whatsAppUrl = buildPackageWhatsAppUrl(packageData, selectedTier);
  const displayPhone = formatWhatsAppNumberDisplay(packageData.whatsappNumber);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${packageData.title} official promotional flyer`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#02050B]/92 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[92vh] flex flex-col bg-[#08101D] border border-white/15 rounded-2xl overflow-hidden shadow-2xl"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/10 bg-[#060C16] shrink-0">
          <div className="min-w-0">
            <h3 className="font-editorial text-lg sm:text-xl text-[#F5F1E8] truncate">
              {packageData.title}
            </h3>
            <p className="text-xs text-slate-400 truncate">
              Official Departure Poster{packageData.taLicense ? ` · ${packageData.taLicense}` : ''}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close flyer preview"
            className="w-10 h-10 rounded-full border border-white/15 text-slate-300 hover:text-white hover:border-white/35 flex items-center justify-center transition-colors duration-150 shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C18C]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Flyer Image Viewport */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 flex items-center justify-center bg-[#040811]">
          {!imageError ? (
            <img
              src={packageData.flyerImage}
              alt={`${packageData.title} official package poster`}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="max-h-[70vh] w-auto max-w-full rounded-lg object-contain shadow-xl"
            />
          ) : (
            <div className="w-full py-16 px-6 text-center rounded-xl border border-white/10 bg-[#0A1220]">
              <p className="font-editorial text-2xl text-[#F5F1E8] mb-2">{packageData.title}</p>
              <p className="text-xs text-slate-400">
                The promotional poster image could not be loaded. Please contact us on WhatsApp for the latest brochure.
              </p>
            </div>
          )}
        </div>

        {/* Bottom CTA Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-5 py-4 border-t border-white/10 bg-[#060C16] shrink-0">
          <span className="text-xs text-slate-300 tabular-nums">
            {selectedTier
              ? `${selectedTier.label} sharing · SGD $${selectedTier.priceSgd.toLocaleString()} · WhatsApp ${displayPhone}`
              : `WhatsApp Booking: ${displayPhone}`}
          </span>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <a
              href={packageData.flyerImage}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full border border-white/15 hover:border-white/35 text-xs font-medium text-slate-200 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open Full Image</span>
            </a>

            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#E6C18C] text-[#0A1220] hover:bg-[#F2D7B3] font-semibold text-xs tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Book Now on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
