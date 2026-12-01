import { TravelPackage } from '../types/package';
import umrahImg from '../assets/images/umrah_card_makkah_1791790192060.jpg';
import alaqsaImg from '../assets/images/alaqsa_card_jerusalem_1791790217271.jpg';

export const CONFIRMED_UMRAH_JUNE_2027_PACKAGE: TravelPackage = {
  id: 'pkg-umrah-12d-jun-2027',
  slug: '12d-umrah-awal-madinah-jun-2027',
  category: 'umrah',
  title: '12D Umrah — Awal Madinah',
  subtitle: '4N Madinah & 6N Makkah · Direct Saudia Flight',
  routeSummary: 'Awal Madinah · 4N Madinah · 6N Makkah',
  taLicense: 'TA 03702',
  whatsappNumber: '6583390201',
  flyerImage: '/assets/aistudio/image_9b19f560.png',
  shortDescription:
    'Confirmed 12-day Awal Madinah Umrah departure from 3 June to 14 June 2027 featuring direct Saudia flights, 5/4-star stays at Dallah Taibah Hotel and Rotana, Madinah-to-Jeddah speed train, international meals, Mutawif guidance, and guided visits to Jabal Magnet, Jabal Malaika, Jabal Nour, and Taif.',
  coverImage: umrahImg,
  departureDate: '2027-06-03',
  returnDate: '2027-06-14',
  duration: '12 Days (4N Madinah · 6N Makkah)',
  priceSgd: 4550,
  priceBasis: 'Per person (Quad sharing)',
  pricingTiers: [
    { label: 'Quad', priceSgd: 4550 },
    { label: 'Triple', priceSgd: 4750 },
    { label: 'Double', priceSgd: 4950 },
  ],
  status: 'published',
  availabilityStatus: 'Available',
  accommodation: [
    {
      hotelName: 'Dallah Taibah Hotel',
      city: 'Madinah',
      nights: 4,
      distanceToHaram: '5/4 Star Hotel · Fullboard International Food',
    },
    {
      hotelName: 'Rotana',
      city: 'Makkah',
      nights: 6,
      distanceToHaram: '5/4 Star Hotel · Daily Breakfast Included',
    },
  ],
  flightDetails: {
    airline: 'Saudia',
    departureAirport: 'Singapore (SIN)',
    arrivalAirport: 'Madinah / Jeddah',
    transit: 'Direct Flight',
    notes: 'Includes Speed Train (Madinah to Jeddah), ground transport, Zam Zam, and luggage with sling bag/haversack.',
  },
  itinerary: [
    {
      day: 'Awal Madinah',
      title: '4 Nights in Madinah Al-Munawwarah',
      description:
        'Check in to Dallah Taibah Hotel with fullboard international dining, guided ziyarah accompanied by our Mutawif, and visits including Jabal Magnet.',
      location: 'Madinah',
    },
    {
      day: 'Intercity Rail',
      title: 'Speed Train — Madinah to Jeddah & Transfer',
      description:
        'Comfortable high-speed rail journey from Madinah to Jeddah with dedicated ground transport provided.',
      location: 'Madinah to Jeddah / Makkah',
    },
    {
      day: 'Makkah Stay',
      title: '6 Nights in Makkah Al-Mukarramah & Taif',
      description:
        'Stay at Rotana with daily breakfast, guided Umrah devotion with Mutawif, and excursions to Jabal Malaika, Jabal Nour, and Taif.',
      location: 'Makkah & Taif',
    },
  ],
  inclusions: [
    'Direct Flight (Saudia)',
    'Umrah Visa',
    'Zam Zam',
    'Medical Insurance',
    '5/4 Star Hotel (Dallah Taibah Hotel & Rotana)',
    'Speed Train — Madinah to Jeddah',
    'Ground Transport',
    'Mutawif',
    'International Food (Fullboard – Madinah, Breakfast – Makkah)',
    'Jabal Magnet',
    'Jabal Malaika',
    'Jabal Nour',
    'Taif',
    'Luggage & Sling Bag / Haversack',
  ],
  exclusions: [],
  importantNotes: [
    'Minimum of 15 adult travellers to confirm a tour with a tour leader.',
    'Price, airline, hotel, and itinerary are subject to change without any notice.',
  ],
  bookingTerms: [
    'Licensed Travel Agency: TA 03702',
    'Enquiries & Booking: +65 8339 0201 · admin@travelwithglamz.com',
  ],
};

export const RETIRED_SAMPLE_PACKAGE_IDS = new Set([
  'pkg-umrah-platinum-sanctuaries',
  'pkg-umrah-ramadan-nights',
]);

export const DEFAULT_PACKAGES: TravelPackage[] = [
  CONFIRMED_UMRAH_JUNE_2027_PACKAGE,
  {
    id: 'pkg-alaqsa-jordan-petra-heritage',
    slug: 'al-aqsa-jordan-petra-heritage',
    category: 'alaqsa',
    title: 'Al-Aqsa, Jordan & Ancient Petra',
    subtitle: 'A transformative journey through sacred prophetic history',
    shortDescription:
      'Discover Jerusalem, Al-Aqsa Sanctuary, the ancient Nabataean wonder of Petra, and the blessed prophetic sites of Jordan with VIP border assistance and bilingual historians.',
    coverImage: alaqsaImg,
    departureDate: '2026-10-18',
    returnDate: '2026-10-28',
    duration: '10 Days / 9 Nights',
    priceSgd: 4980,
    priceBasis: 'Per person (Twin sharing)',
    status: 'published',
    tier: 'Exclusive',
    availabilityStatus: 'Available',
    accommodation: [
      {
        hotelName: 'The American Colony / St. George Hotel',
        city: 'Jerusalem',
        stars: 5,
        nights: 4,
        distanceToHaram: 'Walking distance to Damascus Gate & Al-Aqsa Compound',
        roomType: 'Heritage Executive Room',
      },
      {
        hotelName: 'Mövenpick Resort Petra',
        city: 'Petra / Wadi Musa',
        stars: 5,
        nights: 2,
        distanceToHaram: 'Directly at the archaeological entrance to Petra',
        roomType: 'Superior Sandstone Room',
      },
      {
        hotelName: 'Kempinski Hotel Ishtar Dead Sea / Amman',
        city: 'Amman & Dead Sea',
        stars: 5,
        nights: 3,
        distanceToHaram: 'Overlooking the historic Jordan Rift Valley',
        roomType: 'Panoramic Vista Suite',
      },
    ],
    flightDetails: {
      airline: 'Royal Jordanian / Emirates',
      departureAirport: 'Singapore Changi (SIN)',
      arrivalAirport: 'Amman Queen Alia (AMM)',
      transit: '1 Stop via Dubai or Direct via Bangkok',
      notes: 'Full baggage allowance included with ground border clearance facilitation into Jerusalem.',
    },
    itinerary: [
      {
        day: 'Day 1–2',
        title: 'Arrival in Amman & Prophetic Sites of Jordan',
        description:
          'Arrival at Queen Alia Airport. Visit the Amman Citadel, the historic Cave of the Seven Sleepers (Ashab al-Kahf), and panoramic vistas of Mount Nebo overlooking the Jordan Valley.',
        location: 'Amman & Mount Nebo, Jordan',
      },
      {
        day: 'Day 3–4',
        title: 'Petra Sandstone Wonder & Wadi Rum',
        description:
          'Walk through the spectacular Siq canyon to behold Al-Khazneh (The Treasury) in Petra. Experience an authentic desert sunset tea ceremony with local Bedouin hosts.',
        location: 'Petra & Southern Jordan',
      },
      {
        day: 'Day 5–8',
        title: 'Jerusalem & Masjid Al-Aqsa Compound',
        description:
          'VIP border crossing assistance over the King Hussein Bridge into Jerusalem. Daily prayers in Masjid al-Aqsa and Qubbat As-Sakhrah (Dome of the Rock), subterranean Al-Aqsa, and Mount of Olives.',
        location: 'Jerusalem (Al-Quds)',
      },
      {
        day: 'Day 9–10',
        title: 'Jordan Valley, Dead Sea & Departure',
        description:
          'Cross back to Jordan via Allenby Bridge. Relax along the restorative mineral shores of the Dead Sea before farewell banquet and flight home from Amman.',
        location: 'Dead Sea to Amman',
      },
    ],
    inclusions: [
      'Handpicked 5-star luxury hotels across Amman, Petra, and Jerusalem',
      'VIP border assistance and specialized entry facilitation for Jerusalem',
      'All border crossing taxes, visa processing, and entrance fees to archaeological reserves',
      'Expert bilingual Islamic historians and professional licensed guides throughout',
      'Private air-conditioned executive Mercedes coach transportation',
      'Daily breakfast, traditional Middle Eastern lunches, and gourmet dinners',
    ],
    exclusions: [
      'Personal shopping and optional horseback carriage rides inside Petra canyon',
      'Discretionary gratuities for local drivers and luggage porters',
    ],
    importantNotes: [
      'Singapore passport holders do not require advance visas for Jordan for tourist stays, but entry into Jerusalem is subject to border authority verification.',
      'Modest dress code required within the Al-Aqsa Sanctuary grounds and sacred compounds.',
    ],
    bookingTerms: [
      'Deposit of SGD 1,500 required per traveller upon booking.',
      'Balance payment due 60 days before flight departure.',
    ],
  },
];
