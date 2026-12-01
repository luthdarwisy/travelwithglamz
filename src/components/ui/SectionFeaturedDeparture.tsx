import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { TravelPackage } from '../../types/package';
import { CONFIRMED_UMRAH_JUNE_2027_PACKAGE } from '../../data/defaultPackages';
import { getPublishedPackages } from '../../services/packageService';
import { FeaturedPackageCard } from '../destination/FeaturedPackageCard';
import { PackagePreviewModal } from '../admin/PackagePreviewModal';

interface SectionFeaturedDepartureProps {
  onNavigateUmrah: () => void;
}

export const SectionFeaturedDeparture: React.FC<SectionFeaturedDepartureProps> = ({
  onNavigateUmrah,
}) => {
  const [featuredPackage, setFeaturedPackage] = useState<TravelPackage>(
    CONFIRMED_UMRAH_JUNE_2027_PACKAGE
  );
  const [previewPackage, setPreviewPackage] = useState<TravelPackage | null>(null);

  useEffect(() => {
    let active = true;
    getPublishedPackages('umrah')
      .then((items) => {
        if (!active || items.length === 0) return;
        const confirmed =
          items.find((p) => p.id === CONFIRMED_UMRAH_JUNE_2027_PACKAGE.id) || items[0];
        setFeaturedPackage(confirmed);
      })
      .catch(() => {
        // Retain confirmed local package state on offline or network error
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="featured-departure-section"
      aria-labelledby="featured-departure-heading"
      className="relative py-20 sm:py-28 px-6 sm:px-8 md:px-12 bg-[#060B14] border-t border-white/5"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] text-[#E6C18C] uppercase mb-2.5">
              Now Open for Registration
            </p>
            <h2
              id="featured-departure-heading"
              className="font-editorial text-3xl sm:text-4xl md:text-5xl text-[#F5F1E8] font-light leading-[1.12] [text-wrap:balance]"
            >
              Confirmed Upcoming Umrah Departure
            </h2>
            <p className="mt-3 text-sm text-slate-300/80 leading-relaxed">
              Reserve your place on our June 2027 Awal Madinah group departure directly with our team on WhatsApp.
            </p>
          </div>

          <button
            type="button"
            onClick={onNavigateUmrah}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#E6C18C] hover:text-[#F5F1E8] transition-colors duration-150 whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C18C]"
          >
            <span>View Full Umrah Experience</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Structured Featured Package Card */}
        <FeaturedPackageCard
          pkg={featuredPackage}
          onViewDetails={(pkg) => setPreviewPackage(pkg)}
          onExploreUmrah={onNavigateUmrah}
          showExploreUmrahLink
        />
      </div>

      {/* Full Package Details Modal */}
      <PackagePreviewModal
        isOpen={Boolean(previewPackage)}
        packageData={previewPackage}
        onClose={() => setPreviewPackage(null)}
      />
    </section>
  );
};
