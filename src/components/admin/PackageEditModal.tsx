import React, { useState, useEffect } from 'react';
import { X, Sparkles, Plus, Trash2, Calendar, DollarSign, Hotel, Plane, ListOrdered, CheckCircle2 } from 'lucide-react';
import { TravelPackage, PackageCategory, PackageStatus, PackageTier, AvailabilityStatus } from '../../types/package';
import kaabaImg from '../../assets/images/kaaba_cinematic_hero_1791785940929.jpg';
import umrahImg from '../../assets/images/umrah_card_makkah_1791790192060.jpg';
import medinaImg from '../../assets/images/destination_medina_1791785974736.jpg';
import alaqsaImg from '../../assets/images/alaqsa_card_jerusalem_1791790217271.jpg';
import jordanImg from '../../assets/images/jordan_panel_heritage_1791790231797.jpg';
import petraImg from '../../assets/images/petra_panel_landscape_1791790253268.jpg';

interface PackageEditModalProps {
  packageData: TravelPackage | null; // null means creating a new package
  isOpen: boolean;
  onClose: () => void;
  onSave: (pkg: Omit<TravelPackage, 'id'>, id?: string) => Promise<void>;
}

const PRESET_IMAGES = [
  { label: 'Umrah Makkah', url: umrahImg },
  { label: 'Kaaba Sanctuary', url: kaabaImg },
  { label: 'Medina Sanctuary', url: medinaImg },
  { label: 'Al-Aqsa Dome', url: alaqsaImg },
  { label: 'Petra Sandstone', url: petraImg },
  { label: 'Jordan Heritage', url: jordanImg },
];

export const PackageEditModal: React.FC<PackageEditModalProps> = ({
  packageData,
  isOpen,
  onClose,
  onSave,
}) => {
  const [activeTab, setActiveTab] = useState<'basic' | 'dates' | 'hotels' | 'itinerary' | 'details'>('basic');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [category, setCategory] = useState<PackageCategory>('umrah');
  const [subtitle, setSubtitle] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [coverImage, setCoverImage] = useState(umrahImg);
  const [departureDate, setDepartureDate] = useState('2026-11-15');
  const [returnDate, setReturnDate] = useState('2026-11-26');
  const [duration, setDuration] = useState('12 Days / 11 Nights');
  const [priceSgd, setPriceSgd] = useState<number>(5890);
  const [priceBasis, setPriceBasis] = useState('Per person (Twin sharing)');
  const [status, setStatus] = useState<PackageStatus>('draft');
  const [tier, setTier] = useState<PackageTier>('Platinum');
  const [availabilityStatus, setAvailabilityStatus] = useState<AvailabilityStatus>('Available');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [flyerImage, setFlyerImage] = useState('');

  // Flight details
  const [airline, setAirline] = useState('Saudi Arabian Airlines');
  const [departureAirport, setDepartureAirport] = useState('Singapore Changi (SIN)');
  const [arrivalAirport, setArrivalAirport] = useState('Madinah (MED) / Jeddah (JED)');
  const [flightNotes, setFlightNotes] = useState('Includes 46kg luggage allowance & Zamzam water');

  // Accommodations
  const [accommodations, setAccommodations] = useState<
    Array<{ hotelName: string; city: string; stars?: number; nights?: number; distanceToHaram?: string }>
  >([
    { hotelName: 'The Clock Towers Makkah', city: 'Makkah', stars: 5, nights: 6, distanceToHaram: 'Haram Courtyard' },
  ]);

  // Itinerary
  const [itinerary, setItinerary] = useState<Array<{ day: string; title: string; description: string; location?: string }>>([
    { day: 'Day 1–3', title: 'Arrival & Madinah Ziyarah', description: 'Check-in and guided sanctuary prayers', location: 'Madinah' },
  ]);

  // Inclusions & Exclusions
  const [inclusionsText, setInclusionsText] = useState(
    '5-Star luxury accommodations\nDirect scheduled flights\nUmrah visa & Nusuk Rawdah bookings\nAccompanied by Singapore scholar'
  );
  const [exclusionsText, setExclusionsText] = useState('Personal shopping & laundry\nRoom incidentals');
  const [importantNotesText, setImportantNotesText] = useState('Passports must have 6 months validity.');
  const [bookingTermsText, setBookingTermsText] = useState('SGD 1,500 deposit required upon confirmation.');

  useEffect(() => {
    if (packageData) {
      setTitle(packageData.title || '');
      setSlug(packageData.slug || '');
      setCategory(packageData.category || 'umrah');
      setSubtitle(packageData.subtitle || '');
      setShortDescription(packageData.shortDescription || '');
      setCoverImage(packageData.coverImage || umrahImg);
      setDepartureDate(packageData.departureDate || '');
      setReturnDate(packageData.returnDate || '');
      setDuration(packageData.duration || '');
      setPriceSgd(packageData.priceSgd || 0);
      setPriceBasis(packageData.priceBasis || 'Per person (Twin sharing)');
      setStatus(packageData.status || 'draft');
      setTier(packageData.tier || 'Platinum');
      setAvailabilityStatus(packageData.availabilityStatus || 'Available');
      setWhatsappNumber(packageData.whatsappNumber || '');
      setFlyerImage(packageData.flyerImage || '');
      setAirline(packageData.flightDetails?.airline || '');
      setDepartureAirport(packageData.flightDetails?.departureAirport || '');
      setArrivalAirport(packageData.flightDetails?.arrivalAirport || '');
      setFlightNotes(packageData.flightDetails?.notes || '');
      setAccommodations(
        packageData.accommodation && packageData.accommodation.length > 0
          ? packageData.accommodation
          : [{ hotelName: '', city: 'Makkah', stars: 5 }]
      );
      setItinerary(
        packageData.itinerary && packageData.itinerary.length > 0
          ? packageData.itinerary
          : [{ day: 'Day 1', title: 'Arrival', description: '' }]
      );
      setInclusionsText((packageData.inclusions || []).join('\n'));
      setExclusionsText((packageData.exclusions || []).join('\n'));
      setImportantNotesText((packageData.importantNotes || []).join('\n'));
      setBookingTermsText((packageData.bookingTerms || []).join('\n'));
    } else {
      // Default blank for new package
      setTitle('');
      setSlug('');
      setCategory('umrah');
      setSubtitle('');
      setShortDescription('');
      setCoverImage(umrahImg);
      setDepartureDate('2026-11-15');
      setReturnDate('2026-11-26');
      setDuration('12 Days / 11 Nights');
      setPriceSgd(5890);
      setPriceBasis('Per person (Twin sharing)');
      setStatus('draft');
      setTier('Platinum');
      setAvailabilityStatus('Available');
      setWhatsappNumber('');
      setFlyerImage('');
      setAccommodations([{ hotelName: 'Sanctuary Suite', city: 'Makkah', stars: 5, nights: 6, distanceToHaram: 'Courtyard' }]);
      setItinerary([{ day: 'Day 1–2', title: 'Arrival & Welcome', description: 'VIP airport transfer and hotel check-in' }]);
      setInclusionsText('5-Star luxury accommodations\nScheduled flights\nUmrah visa and guidance');
      setExclusionsText('Personal shopping');
      setImportantNotesText('Passports must have 6 months validity.');
      setBookingTermsText('SGD 1,500 deposit required upon confirmation.');
    }
  }, [packageData, isOpen]);

  if (!isOpen) return null;

  const generateSlugFromTitle = () => {
    if (!title) return;
    const clean = title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-');
    setSlug(clean);
  };

  const handleAddAccommodation = () => {
    setAccommodations([
      ...accommodations,
      { hotelName: '', city: category === 'umrah' ? 'Madinah' : 'Amman', stars: 5, nights: 4, distanceToHaram: '' },
    ]);
  };

  const handleRemoveAccommodation = (index: number) => {
    setAccommodations(accommodations.filter((_, i) => i !== index));
  };

  const handleAddItinerary = () => {
    const nextDayNum = itinerary.length + 1;
    setItinerary([
      ...itinerary,
      { day: `Day ${nextDayNum}`, title: 'Sacred Devotion', description: 'Guided visits and prayer in the sanctuary.' },
    ]);
  };

  const handleRemoveItinerary = (index: number) => {
    setItinerary(itinerary.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    if (!title.trim()) {
      setValidationError('Package title is required.');
      return;
    }

    const finalSlug = slug.trim() || title.toLowerCase().replace(/[^a-z0-9]/g, '-');
    if (!finalSlug) {
      setValidationError('Package URL slug is required.');
      return;
    }

    if (priceSgd < 0 || isNaN(priceSgd)) {
      setValidationError('Price must be a valid non-negative number.');
      return;
    }

    const inclusions = inclusionsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const exclusions = exclusionsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const importantNotes = importantNotesText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const bookingTerms = bookingTermsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const payload: Omit<TravelPackage, 'id'> = {
      title: title.trim(),
      slug: finalSlug,
      category,
      subtitle: subtitle.trim(),
      shortDescription: shortDescription.trim(),
      coverImage,
      departureDate,
      returnDate,
      duration: duration.trim(),
      priceSgd: Number(priceSgd),
      priceBasis: priceBasis.trim(),
      status,
      tier,
      availabilityStatus,
      accommodation: accommodations.filter((a) => a.hotelName.trim().length > 0),
      flightDetails: {
        airline: airline.trim(),
        departureAirport: departureAirport.trim(),
        arrivalAirport: arrivalAirport.trim(),
        notes: flightNotes.trim(),
      },
      itinerary: itinerary.filter((item) => item.title.trim().length > 0),
      inclusions,
      exclusions,
      importantNotes,
      bookingTerms,
      ...(whatsappNumber.trim() ? { whatsappNumber: whatsappNumber.trim() } : {}),
      ...(flyerImage.trim() ? { flyerImage: flyerImage.trim() } : {}),
      ...(packageData?.pricingTiers ? { pricingTiers: packageData.pricingTiers } : {}),
      ...(packageData?.taLicense ? { taLicense: packageData.taLicense } : {}),
      ...(packageData?.routeSummary ? { routeSummary: packageData.routeSummary } : {}),
    };

    try {
      setIsSubmitting(true);
      await onSave(payload, packageData?.id);
      onClose();
    } catch (err: any) {
      setValidationError(err?.message || 'Error saving package to Firestore.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-md">
      <div className="relative w-full max-w-4xl bg-[#091220] border border-[#E6C18C]/30 rounded-2xl shadow-2xl overflow-hidden my-8">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#060C16]">
          <div>
            <span className="text-xs font-mono tracking-[0.2em] text-[#E6C18C] uppercase block">
              Package Management
            </span>
            <h2 className="font-editorial text-xl sm:text-2xl text-white font-normal mt-0.5">
              {packageData ? `Edit Package: ${packageData.title}` : 'Create New Travel Package'}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1 px-6 pt-3 border-b border-white/10 bg-[#08101D] overflow-x-auto text-xs font-mono">
          <button
            type="button"
            onClick={() => setActiveTab('basic')}
            className={`px-4 py-2.5 border-b-2 font-medium uppercase tracking-wider transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'basic'
                ? 'border-[#E6C18C] text-[#E6C18C]'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            1. Overview
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('dates')}
            className={`px-4 py-2.5 border-b-2 font-medium uppercase tracking-wider transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'dates'
                ? 'border-[#E6C18C] text-[#E6C18C]'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            2. Dates & Pricing
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('hotels')}
            className={`px-4 py-2.5 border-b-2 font-medium uppercase tracking-wider transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'hotels'
                ? 'border-[#E6C18C] text-[#E6C18C]'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            3. Hotels & Flight
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('itinerary')}
            className={`px-4 py-2.5 border-b-2 font-medium uppercase tracking-wider transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'itinerary'
                ? 'border-[#E6C18C] text-[#E6C18C]'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            4. Itinerary
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('details')}
            className={`px-4 py-2.5 border-b-2 font-medium uppercase tracking-wider transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'details'
                ? 'border-[#E6C18C] text-[#E6C18C]'
                : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            5. Inclusions & Policies
          </button>
        </div>

        {/* Form Form Body */}
        <form onSubmit={handleSubmit}>
          <div className="max-h-[65vh] overflow-y-auto p-6 space-y-6 text-sm text-slate-200">
            {validationError && (
              <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                <span className="font-semibold">Error:</span> {validationError}
              </div>
            )}

            {/* TAB 1: BASIC INFO */}
            {activeTab === 'basic' && (
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-1.5">
                    Package Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Umrah Platinum Sanctuaries"
                    className="w-full px-4 py-2.5 rounded-lg bg-[#060C16] border border-white/15 focus:border-[#E6C18C] focus:outline-none text-white text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider">
                        URL Slug *
                      </label>
                      <button
                        type="button"
                        onClick={generateSlugFromTitle}
                        className="text-[10px] font-mono text-[#E6C18C] hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <Sparkles className="w-3 h-3" /> Auto from Title
                      </button>
                    </div>
                    <input
                      type="text"
                      required
                      value={slug}
                      onChange={(e) => setSlug(e.target.value)}
                      placeholder="e.g. umrah-platinum-sanctuaries"
                      className="w-full px-4 py-2.5 rounded-lg bg-[#060C16] border border-white/15 focus:border-[#E6C18C] focus:outline-none text-white text-sm font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-1.5">
                      Destination Category *
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as PackageCategory)}
                      className="w-full px-4 py-2.5 rounded-lg bg-[#060C16] border border-white/15 focus:border-[#E6C18C] focus:outline-none text-white text-sm"
                    >
                      <option value="umrah">Umrah (Makkah & Madinah)</option>
                      <option value="alaqsa">Al-Aqsa & Jordan (Jerusalem & Petra)</option>
                      <option value="heritage">Heritage & Prophetic Sites</option>
                      <option value="general">General Sacred Journey</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-1.5">
                      Publishing Status *
                    </label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value as PackageStatus)}
                      className="w-full px-4 py-2.5 rounded-lg bg-[#060C16] border border-white/15 focus:border-[#E6C18C] focus:outline-none text-white text-sm"
                    >
                      <option value="draft">Draft (Private / Hidden)</option>
                      <option value="published">Published (Live on Website)</option>
                      <option value="archived">Archived (Disabled)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-1.5">
                      Package Tier
                    </label>
                    <select
                      value={tier}
                      onChange={(e) => setTier(e.target.value as PackageTier)}
                      className="w-full px-4 py-2.5 rounded-lg bg-[#060C16] border border-white/15 focus:border-[#E6C18C] focus:outline-none text-white text-sm"
                    >
                      <option value="Platinum">Platinum</option>
                      <option value="Exclusive">Exclusive</option>
                      <option value="Signature">Signature</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-1.5">
                      Availability Badge
                    </label>
                    <select
                      value={availabilityStatus}
                      onChange={(e) => setAvailabilityStatus(e.target.value as AvailabilityStatus)}
                      className="w-full px-4 py-2.5 rounded-lg bg-[#060C16] border border-white/15 focus:border-[#E6C18C] focus:outline-none text-white text-sm"
                    >
                      <option value="Available">Available</option>
                      <option value="Filling Fast">Filling Fast</option>
                      <option value="Waitlist">Waitlist</option>
                      <option value="In Curation">In Curation</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-1.5">
                    Subtitle / Tagline
                  </label>
                  <input
                    type="text"
                    value={subtitle}
                    onChange={(e) => setSubtitle(e.target.value)}
                    placeholder="e.g. Front-row Haram view suites & first class high-speed rail"
                    className="w-full px-4 py-2.5 rounded-lg bg-[#060C16] border border-white/15 focus:border-[#E6C18C] focus:outline-none text-white text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-1.5">
                    Short Description
                  </label>
                  <textarea
                    rows={3}
                    value={shortDescription}
                    onChange={(e) => setShortDescription(e.target.value)}
                    placeholder="Curated pilgrimage description for packages listing and cards..."
                    className="w-full px-4 py-2.5 rounded-lg bg-[#060C16] border border-white/15 focus:border-[#E6C18C] focus:outline-none text-white text-sm leading-relaxed"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-2">
                    Cover Image
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-3">
                    {PRESET_IMAGES.map((img, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setCoverImage(img.url)}
                        className={`relative aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                          coverImage === img.url
                            ? 'border-[#E6C18C] scale-102 ring-2 ring-[#E6C18C]/40'
                            : 'border-white/15 opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img src={img.url} alt={img.label} className="w-full h-full object-cover" />
                        <span className="absolute bottom-1 left-1 right-1 text-[9px] font-mono text-white bg-black/60 px-1 rounded truncate">
                          {img.label}
                        </span>
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    value={coverImage}
                    onChange={(e) => setCoverImage(e.target.value)}
                    placeholder="Or enter custom image URL"
                    className="w-full px-4 py-2 rounded-lg bg-[#060C16] border border-white/15 text-xs text-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-1.5">
                      Package WhatsApp Number (Digits Only)
                    </label>
                    <input
                      type="text"
                      value={whatsappNumber}
                      onChange={(e) => setWhatsappNumber(e.target.value)}
                      placeholder="e.g. 6583390201 (defaults to 6592702003)"
                      className="w-full px-4 py-2 rounded-lg bg-[#060C16] border border-white/15 text-xs text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-1.5">
                      Promotional Flyer Image Path / URL
                    </label>
                    <input
                      type="text"
                      value={flyerImage}
                      onChange={(e) => setFlyerImage(e.target.value)}
                      placeholder="e.g. /assets/aistudio/image_9b19f560.png"
                      className="w-full px-4 py-2 rounded-lg bg-[#060C16] border border-white/15 text-xs text-white font-mono"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: DATES & PRICING */}
            {activeTab === 'dates' && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-1.5">
                      Departure Date *
                    </label>
                    <input
                      type="date"
                      value={departureDate}
                      onChange={(e) => setDepartureDate(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg bg-[#060C16] border border-white/15 focus:border-[#E6C18C] focus:outline-none text-white text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-1.5">
                      Return Date
                    </label>
                    <input
                      type="date"
                      value={returnDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg bg-[#060C16] border border-white/15 focus:border-[#E6C18C] focus:outline-none text-white text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-1.5">
                      Duration
                    </label>
                    <input
                      type="text"
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      placeholder="e.g. 12 Days / 11 Nights"
                      className="w-full px-4 py-2.5 rounded-lg bg-[#060C16] border border-white/15 focus:border-[#E6C18C] focus:outline-none text-white text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-1.5">
                      Price in SGD *
                    </label>
                    <input
                      type="number"
                      required
                      min={0}
                      value={priceSgd}
                      onChange={(e) => setPriceSgd(Number(e.target.value))}
                      placeholder="e.g. 5890"
                      className="w-full px-4 py-2.5 rounded-lg bg-[#060C16] border border-white/15 focus:border-[#E6C18C] focus:outline-none text-white text-sm font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-1.5">
                      Price Basis
                    </label>
                    <input
                      type="text"
                      value={priceBasis}
                      onChange={(e) => setPriceBasis(e.target.value)}
                      placeholder="e.g. Per person (Twin sharing)"
                      className="w-full px-4 py-2.5 rounded-lg bg-[#060C16] border border-white/15 focus:border-[#E6C18C] focus:outline-none text-white text-sm"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: HOTELS & FLIGHT */}
            {activeTab === 'hotels' && (
              <div className="space-y-6">
                {/* Accommodations */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono text-[#E6C18C] uppercase tracking-wider">
                      Accommodations List
                    </span>
                    <button
                      type="button"
                      onClick={handleAddAccommodation}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-[#E6C18C]/20 hover:bg-[#E6C18C]/30 text-[#E6C18C] text-xs font-mono transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Hotel
                    </button>
                  </div>

                  <div className="space-y-3">
                    {accommodations.map((acc, index) => (
                      <div
                        key={index}
                        className="p-4 rounded-xl bg-[#060C16] border border-white/10 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center"
                      >
                        <div className="sm:col-span-4">
                          <input
                            type="text"
                            placeholder="Hotel Name"
                            value={acc.hotelName}
                            onChange={(e) => {
                              const updated = [...accommodations];
                              updated[index].hotelName = e.target.value;
                              setAccommodations(updated);
                            }}
                            className="w-full px-3 py-1.5 rounded bg-[#091220] border border-white/15 text-xs text-white"
                          />
                        </div>

                        <div className="sm:col-span-3">
                          <input
                            type="text"
                            placeholder="City (Makkah / Madinah / etc)"
                            value={acc.city}
                            onChange={(e) => {
                              const updated = [...accommodations];
                              updated[index].city = e.target.value;
                              setAccommodations(updated);
                            }}
                            className="w-full px-3 py-1.5 rounded bg-[#091220] border border-white/15 text-xs text-white"
                          />
                        </div>

                        <div className="sm:col-span-4">
                          <input
                            type="text"
                            placeholder="Haram Distance / Details"
                            value={acc.distanceToHaram || ''}
                            onChange={(e) => {
                              const updated = [...accommodations];
                              updated[index].distanceToHaram = e.target.value;
                              setAccommodations(updated);
                            }}
                            className="w-full px-3 py-1.5 rounded bg-[#091220] border border-white/15 text-xs text-white"
                          />
                        </div>

                        <div className="sm:col-span-1 flex justify-end">
                          <button
                            type="button"
                            onClick={() => handleRemoveAccommodation(index)}
                            className="p-1.5 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 rounded transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Flights */}
                <div className="pt-4 border-t border-white/10 space-y-4">
                  <span className="text-xs font-mono text-[#E6C18C] uppercase tracking-wider block">
                    Flight Information
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-mono text-slate-300 uppercase mb-1">Airline</label>
                      <input
                        type="text"
                        value={airline}
                        onChange={(e) => setAirline(e.target.value)}
                        placeholder="e.g. Saudi Arabian Airlines"
                        className="w-full px-3 py-2 rounded bg-[#060C16] border border-white/15 text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono text-slate-300 uppercase mb-1">Departure</label>
                      <input
                        type="text"
                        value={departureAirport}
                        onChange={(e) => setDepartureAirport(e.target.value)}
                        placeholder="e.g. Singapore Changi (SIN)"
                        className="w-full px-3 py-2 rounded bg-[#060C16] border border-white/15 text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono text-slate-300 uppercase mb-1">Arrival</label>
                      <input
                        type="text"
                        value={arrivalAirport}
                        onChange={(e) => setArrivalAirport(e.target.value)}
                        placeholder="e.g. Jeddah (JED)"
                        className="w-full px-3 py-2 rounded bg-[#060C16] border border-white/15 text-xs text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono text-slate-300 uppercase mb-1">Flight Notes</label>
                    <input
                      type="text"
                      value={flightNotes}
                      onChange={(e) => setFlightNotes(e.target.value)}
                      placeholder="e.g. Includes 46kg luggage allowance & Zamzam allocation"
                      className="w-full px-3 py-2 rounded bg-[#060C16] border border-white/15 text-xs text-white"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: ITINERARY */}
            {activeTab === 'itinerary' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-[#E6C18C] uppercase tracking-wider">
                    Day-by-Day Schedule
                  </span>
                  <button
                    type="button"
                    onClick={handleAddItinerary}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-[#E6C18C]/20 hover:bg-[#E6C18C]/30 text-[#E6C18C] text-xs font-mono transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Day
                  </button>
                </div>

                <div className="space-y-3">
                  {itinerary.map((item, index) => (
                    <div key={index} className="p-4 rounded-xl bg-[#060C16] border border-white/10 space-y-2">
                      <div className="flex items-center justify-between gap-3">
                        <input
                          type="text"
                          placeholder="Day (e.g. Day 1–2)"
                          value={item.day}
                          onChange={(e) => {
                            const updated = [...itinerary];
                            updated[index].day = e.target.value;
                            setItinerary(updated);
                          }}
                          className="w-32 px-3 py-1.5 rounded bg-[#091220] border border-white/15 text-xs font-mono text-[#E6C18C]"
                        />

                        <input
                          type="text"
                          placeholder="Itinerary Milestone Title"
                          value={item.title}
                          onChange={(e) => {
                            const updated = [...itinerary];
                            updated[index].title = e.target.value;
                            setItinerary(updated);
                          }}
                          className="flex-1 px-3 py-1.5 rounded bg-[#091220] border border-white/15 text-xs text-white font-medium"
                        />

                        <button
                          type="button"
                          onClick={() => handleRemoveItinerary(index)}
                          className="p-1.5 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 rounded transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <textarea
                        rows={2}
                        placeholder="Description of activities, ziyarah and spiritual circles..."
                        value={item.description}
                        onChange={(e) => {
                          const updated = [...itinerary];
                          updated[index].description = e.target.value;
                          setItinerary(updated);
                        }}
                        className="w-full px-3 py-1.5 rounded bg-[#091220] border border-white/15 text-xs text-slate-300"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 5: INCLUSIONS & POLICIES */}
            {activeTab === 'details' && (
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-1">
                    Key Inclusions (One per line)
                  </label>
                  <textarea
                    rows={4}
                    value={inclusionsText}
                    onChange={(e) => setInclusionsText(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg bg-[#060C16] border border-white/15 text-xs text-white leading-relaxed font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-1">
                    Package Exclusions (One per line)
                  </label>
                  <textarea
                    rows={3}
                    value={exclusionsText}
                    onChange={(e) => setExclusionsText(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg bg-[#060C16] border border-white/15 text-xs text-white leading-relaxed font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-1">
                    Important Notes (One per line)
                  </label>
                  <textarea
                    rows={3}
                    value={importantNotesText}
                    onChange={(e) => setImportantNotesText(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg bg-[#060C16] border border-white/15 text-xs text-white leading-relaxed font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-1">
                    Booking & Deposit Terms (One per line)
                  </label>
                  <textarea
                    rows={3}
                    value={bookingTermsText}
                    onChange={(e) => setBookingTermsText(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg bg-[#060C16] border border-white/15 text-xs text-white leading-relaxed font-mono"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Footer Save Row */}
          <div className="flex items-center justify-between px-6 py-4 border-t border-white/10 bg-[#060C16]">
            <div className="text-[11px] font-mono text-slate-400">
              Status: <span className="text-[#E6C18C] uppercase font-semibold">{status}</span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 rounded-full border border-white/20 text-xs font-mono text-slate-300 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#E6C18C] text-[#0A1220] hover:bg-[#F2D7B3] font-medium text-xs font-mono tracking-wider uppercase transition-colors shadow-lg cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Saving to Firestore...</span>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Save Package</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
