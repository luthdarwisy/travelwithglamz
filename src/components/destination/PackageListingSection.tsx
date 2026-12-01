import React, { useState } from 'react';
import { MessageCircle, Calendar, Sparkles, CheckCircle2, ShieldCheck, ArrowUpRight, Eye, Clock } from 'lucide-react';
import { TravelPackage } from '../../types/package';
import { PackagePreviewModal } from '../admin/PackagePreviewModal';
import { FeaturedPackageCard } from './FeaturedPackageCard';
import { buildPackageWhatsAppUrl } from '../../services/packageService';

export interface VerifiedPackage {
  id: string;
  name: string;
  departureDate?: string;
  duration?: string;
  priceSgd?: string | number;
  itinerarySummary?: string;
  accommodation?: string;
  inclusions?: string[];
  exclusions?: string[];
  status?: 'Available' | 'Filling Fast' | 'Waitlist' | 'In Curation';
  category: 'umrah' | 'alaqsa' | 'general';
}

interface PackageListingSectionProps {
  destinationTitle: string; // e.g., "Umrah" or "Al-Aqsa & Jordan"
  category: 'umrah' | 'alaqsa';
  packages?: (VerifiedPackage | TravelPackage)[];
  onOpenEnquiry: (journeyTitle?: string) => void;
  whatsAppMessage: string;
}

function isTravelPackage(pkg: VerifiedPackage | TravelPackage): pkg is TravelPackage {
  return 'title' in pkg && typeof pkg.title === 'string';
}

function hasFeaturedShowcase(pkg: VerifiedPackage | TravelPackage): boolean {
  if (!isTravelPackage(pkg)) return false;
  return Boolean(pkg.flyerImage || (pkg.pricingTiers && pkg.pricingTiers.length > 0));
}

export const PackageListingSection: React.FC<PackageListingSectionProps> = ({
  destinationTitle,
  packages = [],
  onOpenEnquiry,
  whatsAppMessage,
}) => {
  const [selectedPreviewPackage, setSelectedPreviewPackage] = useState<TravelPackage | null>(null);

  // If real verified packages exist, render the full package directory
  if (packages && packages.length > 0) {
    const featuredPackages = packages.filter((p): p is TravelPackage => hasFeaturedShowcase(p));
    const standardPackages = packages.filter((p) => !hasFeaturedShowcase(p));

    return (
      <section id="available-packages" className="py-24 px-6 sm:px-8 md:px-12 bg-[#060B14] border-t border-white/5 relative">
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-mono tracking-[0.25em] text-[#E6C18C] uppercase">
              Confirmed Departures
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#F5F1E8] font-light mt-3">
              Available {destinationTitle} Packages
            </h2>
            <p className="text-sm text-slate-300/80 mt-2">
              All prices stated in Singapore Dollars (SGD). Reserve directly with our Singapore team on WhatsApp.
            </p>
          </div>

          {featuredPackages.length > 0 && (
            <div className="space-y-8 mb-10">
              {featuredPackages.map((pkg) => (
                <FeaturedPackageCard
                  key={pkg.id}
                  pkg={pkg}
                  onViewDetails={(selected) => setSelectedPreviewPackage(selected)}
                />
              ))}
            </div>
          )}

          {standardPackages.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {standardPackages.map((rawPkg) => {
                const travelPkg = isTravelPackage(rawPkg) ? rawPkg : null;
                const pkgTitle = travelPkg ? travelPkg.title : (rawPkg as VerifiedPackage).name;
                const price = rawPkg.priceSgd;
                const departureDate = rawPkg.departureDate;
                const duration = rawPkg.duration;
                const status = travelPkg
                  ? travelPkg.availabilityStatus || 'Available'
                  : (rawPkg as VerifiedPackage).status || 'Available';
                const coverImage = travelPkg ? travelPkg.coverImage : undefined;
                const shortDesc = travelPkg
                  ? travelPkg.shortDescription
                  : (rawPkg as VerifiedPackage).itinerarySummary;
                const inclusions = rawPkg.inclusions || [];

                const cardWhatsAppUrl = travelPkg
                  ? buildPackageWhatsAppUrl(travelPkg)
                  : `https://wa.me/6592702003?text=${encodeURIComponent(
                      `Assalamualaikum, I'm interested in the ${pkgTitle} package for ${destinationTitle} (Departure: ${departureDate || 'upcoming'}). Could you share the confirmed details?`
                    )}`;

                return (
                  <div
                    key={rawPkg.id}
                    className="bg-[#0A1220]/80 border border-white/10 hover:border-[#E6C18C]/40 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-xl"
                  >
                    {coverImage && (
                      <div className="relative h-56 w-full overflow-hidden bg-black/40">
                        <img
                          src={coverImage}
                          alt={pkgTitle}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1220] via-transparent to-black/30" />
                        <div className="absolute top-4 left-4">
                          <span className="px-3 py-1 rounded-full text-[10px] font-mono tracking-wider uppercase bg-black/60 text-[#E6C18C] border border-[#E6C18C]/30 backdrop-blur-sm">
                            {status}
                          </span>
                        </div>
                      </div>
                    )}

                    <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                      <div>
                        {!coverImage && (
                          <div className="flex items-center justify-between gap-4 mb-4">
                            <span className="text-xs font-mono tracking-wider uppercase text-[#E6C18C]">
                              {status}
                            </span>
                            {price && (
                              <span className="text-xl font-editorial font-medium text-white tabular-nums">
                                From SGD {Number(price).toLocaleString()}
                              </span>
                            )}
                          </div>
                        )}

                        {coverImage && price && (
                          <div className="text-right mb-2">
                            <span className="text-2xl font-editorial font-medium text-[#E6C18C] tabular-nums">
                              SGD {Number(price).toLocaleString()}
                            </span>
                            <span className="text-[11px] text-slate-400 block font-mono">
                              {(travelPkg && travelPkg.priceBasis) || 'Per person, twin sharing'}
                            </span>
                          </div>
                        )}

                        <h3 className="font-editorial text-2xl sm:text-3xl text-white font-medium mb-3">
                          {pkgTitle}
                        </h3>

                        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300/80 mb-5 font-mono">
                          {departureDate && (
                            <span className="flex items-center gap-1.5 tabular-nums">
                              <Calendar className="w-3.5 h-3.5 text-[#E6C18C]" />
                              {departureDate}
                            </span>
                          )}
                          {duration && (
                            <>
                              <span aria-hidden="true" className="text-slate-600">·</span>
                              <span className="flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5 text-[#E6C18C]" />
                                {duration}
                              </span>
                            </>
                          )}
                        </div>

                        {shortDesc && (
                          <p className="text-xs sm:text-sm text-slate-300/80 leading-relaxed mb-6 font-light">
                            {shortDesc}
                          </p>
                        )}

                        {inclusions.length > 0 && (
                          <div className="space-y-2 mb-6 pt-4 border-t border-white/5">
                            <span className="text-[11px] font-mono tracking-wider uppercase text-slate-400 block mb-2">
                              Key Inclusions
                            </span>
                            {inclusions.slice(0, 4).map((inc: string, i: number) => (
                              <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#E6C18C] shrink-0 mt-0.5" />
                                <span>{inc}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="flex flex-col sm:flex-row items-center gap-3 pt-6 border-t border-white/5 mt-6">
                        <a
                          href={cardWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#E6C18C] text-[#0A1220] font-medium text-xs tracking-wider uppercase hover:bg-[#F0D5AE] transition-colors"
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span>Enquire on WhatsApp</span>
                        </a>

                        {travelPkg && travelPkg.itinerary && (
                          <button
                            type="button"
                            onClick={() => setSelectedPreviewPackage(travelPkg)}
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full border border-white/20 hover:border-[#E6C18C] text-xs tracking-wider uppercase text-slate-200 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5 text-[#E6C18C]" />
                            <span>View Details</span>
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => onOpenEnquiry(`${destinationTitle} — ${pkgTitle}`)}
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full border border-white/20 hover:border-white/40 text-xs tracking-wider uppercase text-white hover:bg-white/5 transition-colors cursor-pointer"
                        >
                          <span>Register</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Live Detail Preview Modal */}
        <PackagePreviewModal
          isOpen={!!selectedPreviewPackage}
          packageData={selectedPreviewPackage}
          onClose={() => setSelectedPreviewPackage(null)}
        />
      </section>
    );
  }

  // Polished luxury empty state when no unverified packages are injected
  return (
    <section id="available-packages" className="py-20 sm:py-28 px-6 sm:px-8 md:px-12 bg-gradient-to-b from-[#040811] via-[#070D18] to-[#040811] relative overflow-hidden border-t border-white/5">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#E6C18C]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-[1140px] mx-auto relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#E6C18C]/30 bg-[#E6C18C]/5 text-[11px] font-mono tracking-[0.2em] text-[#E6C18C] uppercase mb-5">
            <Sparkles className="w-3 h-3 text-[#E6C18C]" />
            <span>Upcoming Seasons In Curation</span>
          </div>

          <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl text-[#F5F1E8] font-light leading-[1.15]">
            Upcoming Journeys & Bespoke Departures
          </h2>

          <p className="mt-4 text-xs sm:text-sm text-slate-300/80 leading-relaxed max-w-xl mx-auto">
            Our upcoming scheduled departures and private itineraries for {destinationTitle} are being curated with deliberate care. We intentionally limit group sizes and partner exclusively with verified accommodations steps away from the sanctuaries.
          </p>
        </div>

        {/* Curation Value Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="p-6 sm:p-7 rounded-2xl bg-[#09131C]/60 border border-white/10 backdrop-blur-sm">
            <div className="w-9 h-9 rounded-full bg-[#E6C18C]/10 border border-[#E6C18C]/20 flex items-center justify-center text-[#E6C18C] mb-4">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h3 className="font-editorial text-lg text-white font-medium mb-2">
              Spiritual Accompaniment
            </h3>
            <p className="text-xs text-slate-300/75 leading-relaxed">
              Every group journey is accompanied by respected Islamic scholars and seasoned Singapore pilgrimage leads for continuous spiritual guidance and daily circles of reflection.
            </p>
          </div>

          <div className="p-6 sm:p-7 rounded-2xl bg-[#09131C]/60 border border-white/10 backdrop-blur-sm">
            <div className="w-9 h-9 rounded-full bg-[#E6C18C]/10 border border-[#E6C18C]/20 flex items-center justify-center text-[#E6C18C] mb-4">
              <Calendar className="w-4 h-4" />
            </div>
            <h3 className="font-editorial text-lg text-white font-medium mb-2">
              Thoughtful Sanctuary Access
            </h3>
            <p className="text-xs text-slate-300/75 leading-relaxed">
              We prioritize properties within easy walking proximity to the holy courtyards, giving elders and families effortless access to every prayer without fatigue.
            </p>
          </div>

          <div className="p-6 sm:p-7 rounded-2xl bg-[#09131C]/60 border border-white/10 backdrop-blur-sm">
            <div className="w-9 h-9 rounded-full bg-[#E6C18C]/10 border border-[#E6C18C]/20 flex items-center justify-center text-[#E6C18C] mb-4">
              <MessageCircle className="w-4 h-4" />
            </div>
            <h3 className="font-editorial text-lg text-white font-medium mb-2">
              Singapore Concierge Care
            </h3>
            <p className="text-xs text-slate-300/75 leading-relaxed">
              From visa submissions and Nusuk permits to private transit arrangements and dietary requests, our dedicated team in Singapore is available round the clock.
            </p>
          </div>
        </div>

        {/* Call to Action Container */}
        <div className="p-8 sm:p-10 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#0C1523] via-[#0E192B] to-[#0C1523] border border-[#E6C18C]/20 text-center flex flex-col items-center">
          <span className="text-[11px] font-mono tracking-[0.24em] text-[#E6C18C] uppercase mb-2">
            Register Early Interest
          </span>
          <h3 className="font-editorial text-2xl sm:text-3xl text-white font-normal mb-3 max-w-xl">
            Be the First to Receive {destinationTitle} Schedules
          </h3>
          <p className="text-xs sm:text-sm text-slate-300/80 max-w-lg mb-8 leading-relaxed">
            Register your early interest below to receive confirmed itineraries, departure dates and priority reservations the moment registrations open, or speak directly with our concierge for private group travel.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <a
              href={`https://wa.me/6592702003?text=${encodeURIComponent(whatsAppMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#E6C18C] text-[#0A1220] hover:bg-[#F2D7B3] font-medium text-xs tracking-wider uppercase transition-all duration-300 shadow-[0_4px_20px_rgba(230,193,140,0.25)] hover:shadow-[0_6px_25px_rgba(230,193,140,0.4)] cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Enquire on WhatsApp</span>
            </a>

            <button
              onClick={() => onOpenEnquiry(destinationTitle)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full border border-white/20 hover:border-[#E6C18C]/60 text-white hover:text-[#E6C18C] bg-white/5 hover:bg-white/10 font-medium text-xs tracking-wider uppercase transition-all duration-300 cursor-pointer"
            >
              <span>Register Interest</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#E6C18C]" />
            </button>
          </div>

          <p className="text-[11px] text-slate-400/70 mt-5 font-mono">
            Official TravelWithGlamz WhatsApp: +65 9270 2003 · Singapore Registered
          </p>
        </div>
      </div>
    </section>
  );
};
