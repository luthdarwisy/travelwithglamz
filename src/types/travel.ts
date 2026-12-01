export interface JourneyPackage {
  id: string;
  title: string;
  subtitle: string;
  category: 'umrah' | 'heritage' | 'bespoke' | 'nature';
  location: string;
  duration: string;
  season: string;
  image: string;
  highlights: string[];
  description: string;
  itinerary: {
    day: string;
    title: string;
    description: string;
  }[];
  included: string[];
  tier: 'Signature' | 'Exclusive' | 'Platinum';
}

export interface CoordinatesBeacon {
  name: string;
  coordinates: string;
  lat: number;
  lng: number;
  significance: string;
}

export interface EnquiryFormData {
  fullName: string;
  email: string;
  phone: string;
  journeyType: string;
  travelMonth: string;
  guestsCount: number;
  specialRequests: string;
}
