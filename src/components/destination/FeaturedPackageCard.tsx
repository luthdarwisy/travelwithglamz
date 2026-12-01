import React, { useState } from 'react';
import { MessageCircle, Maximize2, Check, ArrowRight, Eye } from 'lucide-react';
import { TravelPackage, PricingTier } from '../../types/package';
import {
  buildPackageWhatsAppUrl,
  formatPackageDateRange,
  formatWhatsAppNumberDisplay,
} from '../../services/packageService';
import { FlyerLightboxModal } from './FlyerLightboxModal';

interface FeaturedPackageCardProps {
  pkg: TravelPackage;
  onViewDetails?: (pkg: TravelPackage) => void;
  onExploreUmrah?: () => void;
  showExploreUmrahLink?: boolean;
}

export const FeaturedPackageCard: React.FC<FeaturedPackageCardProps> = ({
  pkg,
  onViewDetails,
  onExploreUmrah,
  showExploreUmrahLink = false,
}) => {
  const tiers: PricingTier[] =
    pkg.pricingTiers && pkg.pricingTiers.length > 0
      ? pkg.pricingTiers
      : [{ label: 'Standard', priceSgd: pkg.priceSgd }];

  const [selectedTierIndex, setSelectedTierIndex] = useState(0);
  const [isFlyerOpen, setIsFlyerOpen] = useState(false);
  const [flyerFailed, setFlyerFailed] = useState(false);

  const activeTier = tiers[selectedTierIndex] || tiers[0];
  const dateRange = formatPackageDateRange(pkg.departureDate, pkg.returnDate);
  const whatsAppUrl = buildPackageWhatsAppUrl(pkg, activeTier);
  const whatsAppDisplay = formatWhatsAppNumberDisplay(pkg.whatsappNumber);

  return (
    <>
      <article className="bg-[#0A1220] border border-white/10 rounded-2xl overflow-hidden transition-colors duration-200 hover:border-[#E6C18C]/35">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Column: Clickable Official Flyer Showcase */}
          <div className="lg:col-span-5 relative bg-[#060C16] border-b lg:border-b-0 lg:border-r border-white/10 p-5 sm:p-6 flex flex-col justify-between">
            <button
              type="button"
              onClick={() => pkg.flyerImage && setIsFlyerOpen(true)}
              disabled={!pkg.flyerImage}
              aria-label={`Inspect official flyer for ${pkg.title}`}
              className="group relative w-full flex-1 flex items-center justify-center rounded-xl overflow-hidden bg-[#040811] border border-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C18C] cursor-pointer"
            >
              {pkg.flyerImage && !flyerFailed ? (
                <>
                  <img
                    src={pkg.flyerImage}
                    alt={`${pkg.title} promotional poster showing dates, hotels, inclusions, and SGD pricing`}
                    referrerPolicy="no-referrer"
                    onError={() => setFlyerFailed(true)}
                    className="w-full h-full max-h-[540px] object-contain transition-transform duration-200 ease-out group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-x-0 bottom-0 pt-10 pb-3.5 px-4 bg-gradient-to-t from-[#040811]/95 via-[#040811]/60 to-transparent flex items-center justify-between">
                    <span className="text-xs font-medium text-[#F5F1E8]">
                      View Official Flyer
                    </span>
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#0A1220]/90 border border-white/20 text-[#E6C18C] transition-transform duration-150 group-hover:scale-105">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </>
              ) : (
                <div className="relative w-full h-full min-h-[340px]">
                  <img
                    src={pkg.coverImage}
                    alt={pkg.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040811]/85 via-transparent to-transparent" />
                </div>
              )}
            </button>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
              <span>{pkg.availabilityStatus || 'Available'}</span>
              {pkg.taLicense && (
                <span className="tabular-nums text-slate-300">License {pkg.taLicense}</span>
              )}
            </div>
          </div>

          {/* Right Column: Structured Package Details & Interactive Booking CTA */}
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-7">
            <div className="space-y-6">
              {/* Unboxed Metadata Lead-In (Zero-Pill Discipline) */}
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#E6C18C] font-medium tabular-nums">
                  {dateRange && <span>{dateRange}</span>}
                  {pkg.routeSummary && (
                    <>
                      <span aria-hidden="true" className="text-slate-600">·</span>
                      <span>{pkg.routeSummary}</span>
                    </>
                  )}
                  {pkg.flightDetails?.airline && (
                    <>
                      <span aria-hidden="true" className="text-slate-600">·</span>
                      <span>{pkg.flightDetails.airline} {pkg.flightDetails.transit || 'Direct'}</span>
                    </>
                  )}
                </div>

                <h3 className="font-editorial text-3xl sm:text-4xl text-[#F5F1E8] font-normal leading-tight [text-wrap:balance]">
                  {pkg.title}
                </h3>

                <p className="text-sm text-slate-300/85 leading-relaxed max-w-2xl">
                  {pkg.shortDescription}
                </p>
              </div>

              {/* Hotels & Transit Summary (Hairline-separated, no nested card boxes) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-5 border-t border-white/10">
                {pkg.accommodation && pkg.accommodation.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-medium text-slate-400">
                      Accommodations (5/4 Star Hotel)
                    </h4>
                    <ul className="space-y-1.5 text-sm text-[#F5F1E8]">
                      {pkg.accommodation.map((hotel, idx) => (
                        <li key={idx} className="leading-snug">
                          <span className="font-medium">{hotel.hotelName}</span>
                          <span className="text-slate-400 text-xs block">
                            {hotel.city}
                            {hotel.nights ? ` · ${hotel.nights} Nights` : ''}
                            {hotel.distanceToHaram ? ` · ${hotel.distanceToHaram.replace('5/4 Star Hotel · ', '')}` : ''}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="space-y-2">
                  <h4 className="text-xs font-medium text-slate-400">
                    Flights, Speed Train & Meals
                  </h4>
                  <ul className="space-y-1.5 text-sm text-[#F5F1E8]">
                    <li>
                      <span className="font-medium">
                        {pkg.flightDetails?.airline || 'Saudia'} Direct Flight
                      </span>
                      <span className="text-slate-400 text-xs block">
                        Speed Train (Madinah to Jeddah) & ground transport
                      </span>
                    </li>
                    <li>
                      <span className="font-medium">International Food Included</span>
                      <span className="text-slate-400 text-xs block">
                        Fullboard in Madinah · Daily Breakfast in Makkah
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Package Inclusions Grid */}
              {pkg.inclusions && pkg.inclusions.length > 0 && (
                <div className="pt-5 border-t border-white/10">
                  <h4 className="text-xs font-medium text-slate-400 mb-3">
                    Package Includes
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                    {pkg.inclusions.map((item, index) => (
                      <div key={index} className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-200 leading-snug">
                        <Check className="w-3.5 h-3.5 text-[#E6C18C] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Interactive Room Sharing Pricing Tiers (SGD) */}
              <div className="pt-5 border-t border-white/10">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                  <h4 className="text-xs font-medium text-slate-400">
                    Select Room Sharing (Prices in SGD)
                  </h4>
                  <span className="text-xs text-slate-400 tabular-nums">
                    Selected: <strong className="text-[#E6C18C] font-medium">{activeTier.label} · SGD ${activeTier.priceSgd.toLocaleString()}</strong>
                  </span>
                </div>

                <div
                  role="group"
                  aria-label="Room occupancy pricing options"
                  className="grid grid-cols-3 gap-2.5"
                >
                  {tiers.map((tier, idx) => {
                    const isSelected = idx === selectedTierIndex;
                    return (
                      <button
                        key={tier.label}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedTierIndex(idx)}
                        className={`px-3 py-3 rounded-xl border text-left transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C18C] ${
                          isSelected
                            ? 'bg-[#E6C18C]/12 border-[#E6C18C] text-[#F5F1E8]'
                            : 'bg-[#060C16] border-white/10 text-slate-300 hover:border-white/25 hover:text-white'
                        }`}
                      >
                        <span className="block text-xs text-slate-400 font-medium">
                          {tier.label}
                        </span>
                        <span
                          className={`block font-editorial text-xl sm:text-2xl mt-0.5 tabular-nums ${
                            isSelected ? 'text-[#E6C18C]' : 'text-[#F5F1E8]'
                          }`}
                        >
                          ${tier.priceSgd.toLocaleString()}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Primary WhatsApp Booking CTA & Secondary Actions */}
            <div className="space-y-4 pt-5 border-t border-white/10">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#E6C18C] text-[#0A1220] hover:bg-[#F2D7B3] font-semibold text-xs sm:text-sm tracking-wide transition-colors duration-150 shadow-[0_6px_24px_rgba(230,193,140,0.22)] whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>Book Now on WhatsApp</span>
                </a>

                {onViewDetails && (
                  <button
                    type="button"
                    onClick={() => onViewDetails(pkg)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full border border-white/20 hover:border-[#E6C18C]/60 text-xs font-medium text-[#F5F1E8] hover:text-[#E6C18C] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C18C]"
                  >
                    <Eye className="w-4 h-4 shrink-0" />
                    <span>Full Details</span>
                  </button>
                )}

                {showExploreUmrahLink && onExploreUmrah && (
                  <button
                    type="button"
                    onClick={onExploreUmrah}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-3.5 text-xs font-medium text-slate-300 hover:text-[#E6C18C] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C18C]"
                  >
                    <span>Umrah Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Direct Contact & Mandatory Flyer Terms */}
              <div className="space-y-1 text-xs text-slate-400">
                <p className="tabular-nums text-slate-300/90">
                  Booking WhatsApp: {whatsAppDisplay} · admin@travelwithglamz.com
                </p>
                {pkg.importantNotes && pkg.importantNotes.length > 0 && (
                  <p className="text-[11px] text-slate-400/80 leading-relaxed">
                    {pkg.importantNotes.join(' ')}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </article>

      <FlyerLightboxModal
        isOpen={isFlyerOpen}
        packageData={pkg}
        selectedTier={activeTier}
        onClose={() => setIsFlyerOpen(false)}
      />
    </>
  );
};
