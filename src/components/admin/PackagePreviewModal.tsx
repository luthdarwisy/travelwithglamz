import React, { useEffect, useState } from 'react';
import { X, Calendar, Clock, Plane, Hotel, Check, MessageCircle, Maximize2 } from 'lucide-react';
import { TravelPackage, PricingTier } from '../../types/package';
import {
  buildPackageWhatsAppUrl,
  formatPackageDateRange,
  formatWhatsAppNumberDisplay,
} from '../../services/packageService';
import { FlyerLightboxModal } from '../destination/FlyerLightboxModal';

interface PackagePreviewModalProps {
  packageData: TravelPackage | null;
  isOpen: boolean;
  onClose: () => void;
}

export const PackagePreviewModal: React.FC<PackagePreviewModalProps> = ({
  packageData,
  isOpen,
  onClose,
}) => {
  const [selectedTierIndex, setSelectedTierIndex] = useState(0);
  const [isFlyerOpen, setIsFlyerOpen] = useState(false);

  useEffect(() => {
    setSelectedTierIndex(0);
    setIsFlyerOpen(false);
  }, [packageData?.id, isOpen]);

  useEffect(() => {
    if (!isOpen || isFlyerOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isFlyerOpen, onClose]);

  if (!isOpen || !packageData) return null;

  const pricingTiers: PricingTier[] =
    packageData.pricingTiers && packageData.pricingTiers.length > 0
      ? packageData.pricingTiers
      : [];
  const activeTier = pricingTiers[selectedTierIndex];
  const dateRange =
    formatPackageDateRange(packageData.departureDate, packageData.returnDate) ||
    packageData.departureDate;
  const whatsAppEnquiryUrl = buildPackageWhatsAppUrl(packageData, activeTier);
  const whatsAppDisplay = formatWhatsAppNumberDisplay(packageData.whatsappNumber);

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="package-details-modal-title"
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-md"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl bg-[#08101D] border border-[#E6C18C]/30 rounded-2xl shadow-2xl overflow-hidden my-8"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#060C16]">
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
              <span className="font-medium tracking-[0.16em] text-[#E6C18C] uppercase">
                Package Details
              </span>
              {packageData.taLicense && (
                <>
                  <span aria-hidden="true" className="text-slate-600">·</span>
                  <span className="tabular-nums text-slate-300">License {packageData.taLicense}</span>
                </>
              )}
              {packageData.status !== 'published' && (
                <>
                  <span aria-hidden="true" className="text-slate-600">·</span>
                  <span className="text-amber-300 uppercase font-mono">{packageData.status}</span>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C18C]"
              aria-label="Close package details"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Scrollable Body */}
          <div className="max-h-[78vh] overflow-y-auto p-6 sm:p-8 space-y-8 text-slate-200">
            {/* Hero Banner */}
            <div className="relative h-60 sm:h-72 rounded-xl overflow-hidden border border-white/10">
              <img
                src={packageData.coverImage || '/placeholder.jpg'}
                alt={packageData.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08101D] via-[#08101D]/45 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-mono text-[#E6C18C] uppercase tracking-wider block mb-1">
                    {packageData.category.toUpperCase()}
                    {packageData.routeSummary
                      ? ` · ${packageData.routeSummary}`
                      : packageData.tier
                      ? ` · ${packageData.tier}`
                      : ''}
                  </span>
                  <h2
                    id="package-details-modal-title"
                    className="font-editorial text-3xl sm:text-4xl text-white font-normal leading-tight"
                  >
                    {packageData.title}
                  </h2>
                  {packageData.subtitle && (
                    <p className="text-xs sm:text-sm text-slate-300/90 mt-1 max-w-2xl font-light">
                      {packageData.subtitle}
                    </p>
                  )}
                </div>

                {packageData.flyerImage && (
                  <button
                    type="button"
                    onClick={() => setIsFlyerOpen(true)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#060C16]/90 border border-[#E6C18C]/40 text-xs font-medium text-[#E6C18C] hover:bg-[#0A1220] hover:text-[#F5F1E8] transition-colors shrink-0 cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>View Official Flyer</span>
                  </button>
                )}
              </div>
            </div>

            {/* Quick Specs Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-xl bg-[#0C1626] border border-white/10">
              <div>
                <span className="text-[11px] text-slate-400 block mb-1">Starting Price (SGD)</span>
                <span className="text-xl font-editorial font-medium text-[#E6C18C] tabular-nums">
                  SGD ${(activeTier ? activeTier.priceSgd : packageData.priceSgd).toLocaleString()}
                </span>
                <span className="text-[11px] text-slate-400 block mt-0.5">
                  {activeTier ? `${activeTier.label} sharing` : packageData.priceBasis}
                </span>
              </div>

              <div>
                <span className="text-[11px] text-slate-400 block mb-1">Duration</span>
                <div className="flex items-center gap-1.5 text-sm text-white font-medium">
                  <Clock className="w-3.5 h-3.5 text-[#E6C18C] shrink-0" />
                  <span>{packageData.duration}</span>
                </div>
              </div>

              <div>
                <span className="text-[11px] text-slate-400 block mb-1">Travel Dates</span>
                <div className="flex items-center gap-1.5 text-sm text-white font-medium tabular-nums">
                  <Calendar className="w-3.5 h-3.5 text-[#E6C18C] shrink-0" />
                  <span>{dateRange}</span>
                </div>
              </div>

              <div>
                <span className="text-[11px] text-slate-400 block mb-1">Availability</span>
                <span className="text-sm text-[#F5F1E8] font-medium">
                  {packageData.availabilityStatus || 'Available'}
                </span>
              </div>
            </div>

            {/* Room Sharing Pricing Tiers Selector */}
            {pricingTiers.length > 0 && (
              <div>
                <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-[#E6C18C] mb-3">
                  Room Sharing Rates (SGD)
                </h3>
                <div
                  role="group"
                  aria-label="Room occupancy pricing options"
                  className="grid grid-cols-1 sm:grid-cols-3 gap-3"
                >
                  {pricingTiers.map((tier, idx) => {
                    const isSelected = idx === selectedTierIndex;
                    return (
                      <button
                        key={tier.label}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedTierIndex(idx)}
                        className={`p-4 rounded-xl border text-left transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C18C] ${
                          isSelected
                            ? 'bg-[#E6C18C]/12 border-[#E6C18C] text-[#F5F1E8]'
                            : 'bg-[#0A1322] border-white/10 text-slate-300 hover:border-white/25'
                        }`}
                      >
                        <span className="text-xs text-slate-400 block">{tier.label} Sharing</span>
                        <span
                          className={`font-editorial text-2xl mt-0.5 block tabular-nums ${
                            isSelected ? 'text-[#E6C18C]' : 'text-[#F5F1E8]'
                          }`}
                        >
                          SGD ${tier.priceSgd.toLocaleString()}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Short Description */}
            <div>
              <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-[#E6C18C] mb-2">
                Journey Overview
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed font-light">
                {packageData.shortDescription}
              </p>
            </div>

            {/* Accommodation & Flight */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Hotels */}
              <div className="p-5 rounded-xl bg-[#0A1322] border border-white/10">
                <div className="flex items-center gap-2 text-xs font-medium text-[#E6C18C] uppercase tracking-wider mb-4">
                  <Hotel className="w-4 h-4" />
                  <span>Sanctuary Accommodations</span>
                </div>
                <div className="space-y-3">
                  {packageData.accommodation && packageData.accommodation.length > 0 ? (
                    packageData.accommodation.map((acc, i) => (
                      <div key={i} className="pb-3 border-b border-white/5 last:border-0 last:pb-0">
                        <div className="flex items-center justify-between text-xs text-white font-medium">
                          <span>{acc.hotelName}</span>
                          {acc.stars && <span className="text-[#E6C18C]">★ {acc.stars} Star</span>}
                        </div>
                        <div className="text-[11px] text-slate-400 mt-0.5">
                          {acc.city} {acc.nights ? `· ${acc.nights} Nights` : ''}
                        </div>
                        {acc.distanceToHaram && (
                          <div className="text-[11px] text-[#E6C18C]/90 mt-1">
                            {acc.distanceToHaram}
                          </div>
                        )}
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-slate-400">Verified sanctuary accommodations</p>
                  )}
                </div>
              </div>

              {/* Flight */}
              <div className="p-5 rounded-xl bg-[#0A1322] border border-white/10">
                <div className="flex items-center gap-2 text-xs font-medium text-[#E6C18C] uppercase tracking-wider mb-4">
                  <Plane className="w-4 h-4" />
                  <span>Flight & Transit</span>
                </div>
                <div className="space-y-2 text-xs">
                  <div>
                    <span className="text-slate-400">Carrier: </span>
                    <span className="text-white font-medium">
                      {packageData.flightDetails?.airline || 'Scheduled Carrier'}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400">Route: </span>
                    <span className="text-white font-medium">
                      {packageData.flightDetails?.departureAirport || 'Singapore SIN'} →{' '}
                      {packageData.flightDetails?.arrivalAirport || 'Madinah / Jeddah'}
                    </span>
                  </div>
                  {packageData.flightDetails?.notes && (
                    <p className="text-[11px] text-slate-400 leading-relaxed mt-2 pt-2 border-t border-white/5">
                      {packageData.flightDetails.notes}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Itinerary */}
            {packageData.itinerary && packageData.itinerary.length > 0 && (
              <div>
                <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-[#E6C18C] mb-4">
                  Journey Schedule
                </h3>
                <div className="space-y-3">
                  {packageData.itinerary.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-[#091220] border border-white/5 flex flex-col sm:flex-row gap-3 sm:gap-6"
                    >
                      <div className="sm:w-28 shrink-0">
                        <span className="text-xs font-mono text-[#E6C18C] uppercase tracking-wider block">
                          {item.day}
                        </span>
                        {item.location && (
                          <span className="text-[11px] text-slate-400 block mt-0.5">
                            {item.location}
                          </span>
                        )}
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-white mb-1">{item.title}</h4>
                        <p className="text-xs text-slate-300 leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Inclusions */}
            {packageData.inclusions && packageData.inclusions.length > 0 && (
              <div className="p-5 rounded-xl bg-[#0A1322] border border-white/10">
                <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-[#E6C18C] mb-3">
                  Package Includes
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {packageData.inclusions.map((inc, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                      <Check className="w-3.5 h-3.5 text-[#E6C18C] shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Important Notes & Booking Terms */}
            {((packageData.importantNotes && packageData.importantNotes.length > 0) ||
              (packageData.bookingTerms && packageData.bookingTerms.length > 0)) && (
              <div className="p-5 rounded-xl bg-[#060C16] border border-white/10 space-y-2 text-xs text-slate-400">
                <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-slate-300 mb-2">
                  Important Terms & Notes
                </h3>
                {packageData.importantNotes?.map((note, idx) => (
                  <p key={`note-${idx}`} className="leading-relaxed">
                    {note}
                  </p>
                ))}
                {packageData.bookingTerms?.map((term, idx) => (
                  <p key={`term-${idx}`} className="leading-relaxed">
                    {term}
                  </p>
                ))}
              </div>
            )}

            {/* Action Row */}
            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-slate-400 tabular-nums">
                Booking WhatsApp: {whatsAppDisplay} · admin@travelwithglamz.com
              </span>

              <a
                href={whatsAppEnquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#E6C18C] text-[#0A1220] font-semibold text-xs tracking-wide hover:bg-[#F2D7B3] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Book Now on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <FlyerLightboxModal
        isOpen={isFlyerOpen}
        packageData={packageData}
        selectedTier={activeTier}
        onClose={() => setIsFlyerOpen(false)}
      />
    </>
  );
};
