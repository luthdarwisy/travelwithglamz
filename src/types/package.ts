export type PackageCategory = 'umrah' | 'alaqsa' | 'heritage' | 'general';
export type PackageStatus = 'draft' | 'published' | 'archived';
export type PackageTier = 'Signature' | 'Exclusive' | 'Platinum';
export type AvailabilityStatus = 'Available' | 'Filling Fast' | 'Waitlist' | 'In Curation';

export interface AccommodationItem {
  hotelName: string;
  city: string;
  stars?: number;
  nights?: number;
  distanceToHaram?: string;
  roomType?: string;
}

export interface FlightDetails {
  airline?: string;
  flightNumber?: string;
  departureAirport?: string;
  arrivalAirport?: string;
  transit?: string;
  notes?: string;
}

export interface ItineraryItem {
  day: string; // e.g. "Day 1-2" or "Day 1"
  title: string;
  description: string;
  location?: string;
}

export interface PricingTier {
  label: string; // e.g. "Quad", "Triple", "Double"
  priceSgd: number;
}

export interface TravelPackage {
  id: string;
  slug: string;
  category: PackageCategory;
  title: string;
  subtitle?: string;
  routeSummary?: string;
  taLicense?: string;
  whatsappNumber?: string; // Digits only with country code, e.g. "6583390201"
  flyerImage?: string;
  shortDescription: string;
  coverImage: string;
  departureDate: string; // Machine-readable string, e.g. "2027-06-03"
  returnDate: string;    // Machine-readable string, e.g. "2027-06-14"
  duration: string;      // e.g. "12 Days (4N Madinah · 6N Makkah)"
  priceSgd: number;      // Starting price in SGD, e.g. 4550
  priceBasis: string;    // e.g. "Per person (Quad sharing)"
  pricingTiers?: PricingTier[];
  status: PackageStatus;
  tier?: PackageTier;
  availabilityStatus?: AvailabilityStatus;
  accommodation: AccommodationItem[];
  flightDetails: FlightDetails;
  itinerary: ItineraryItem[];
  inclusions: string[];
  exclusions: string[];
  importantNotes: string[];
  bookingTerms: string[];
  createdBy?: string;
  createdAt?: string | { seconds: number; nanoseconds: number };
  updatedAt?: string | { seconds: number; nanoseconds: number };
  publishedAt?: string | { seconds: number; nanoseconds: number };
}

export interface AdminUserRecord {
  uid: string;
  email: string;
  role: 'admin';
  displayName?: string;
  photoURL?: string;
  createdAt?: string | { seconds: number; nanoseconds: number };
  lastLoginAt?: string | { seconds: number; nanoseconds: number };
}
