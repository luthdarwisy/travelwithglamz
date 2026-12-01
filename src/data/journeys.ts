import { JourneyPackage, CoordinatesBeacon } from '../types/travel';
import umrahCardImg from '../assets/images/umrah_card_makkah_1791790192060.jpg';
import alaqsaCardImg from '../assets/images/alaqsa_card_jerusalem_1791790217271.jpg';
import jordanPanelImg from '../assets/images/jordan_panel_heritage_1791790231797.jpg';
import petraPanelImg from '../assets/images/petra_panel_landscape_1791790253268.jpg';
import alaqsaColonnadeImg from '../assets/images/alaqsa_panel_colonnade_1791790319188.jpg';

export const SACRED_BEACONS: CoordinatesBeacon[] = [
  {
    name: 'The Holy Kaaba, Mecca',
    coordinates: '21.4225° N, 39.8262° E',
    lat: 21.4225,
    lng: 39.8262,
    significance: 'The Qibla and focal point of unity for believers worldwide.',
  },
  {
    name: 'Al-Masjid an-Nabawi, Medina',
    coordinates: '24.4686° N, 39.6142° E',
    lat: 24.4686,
    lng: 39.6142,
    significance: 'The City of the Prophet, sanctuary of serenity and peace.',
  },
  {
    name: 'Al-Aqsa Sanctuary, Jerusalem',
    coordinates: '31.7761° N, 35.2358° E',
    lat: 31.7761,
    lng: 35.2358,
    significance: 'The third holiest sanctuary in Islam and the site of Isra and Mi’raj.',
  },
  {
    name: 'Petra & Jordan Valley',
    coordinates: '30.3285° N, 35.4444° E',
    lat: 30.3285,
    lng: 35.4444,
    significance: 'Ancient biblical and prophetic lands of Jordan, Mount Nebo and Wadi Rum.',
  },
];

export const JOURNEY_PACKAGES: JourneyPackage[] = [
  {
    id: 'umrah-holy-cities',
    title: 'Umrah',
    subtitle: 'A Journey to the Holy Cities',
    category: 'umrah',
    location: 'Makkah & Madinah, Saudi Arabia',
    duration: '12 Days / 11 Nights',
    season: 'Autumn / Winter 2026',
    image: umrahCardImg,
    highlights: [
      'Front-row panoramic Haram courtyard suites in Makkah',
      'Accompanied by revered Islamic scholar and spiritual mentors',
      'Private Haramain High-Speed Rail First Class between Holy Cities',
      'Special private Rawdah Mubarak permit arrangements in Madinah',
    ],
    description:
      'Walk in the footsteps of the Prophets and experience the spiritual beauty of Makkah and Madinah. A deeply transformative pilgrimage curated for seekers of stillness and spiritual clarity, supported by white-glove logistics.',
    itinerary: [
      {
        day: 'Day 1–4',
        title: 'Medina Al-Munawwarah & The Prophet’s Mosque',
        description: 'Check-in to luxury sanctuary steps away from the Prophet’s courtyard. Guided ziyarah to Mount Uhud, Masjid Quba, and private quiet hours in Al-Rawdah al-Sharifah.',
      },
      {
        day: 'Day 5',
        title: 'First Class Bullet Train to Makkah',
        description: 'Assume Ihram at Dhul Hulaifah Miqat. Travel aboard the Haramain High-Speed Train into Makkah Al-Mukarramah.',
      },
      {
        day: 'Day 6–10',
        title: 'The Sacred Tawaf & Night Devotions',
        description: 'Perform Umrah with personal guidance. Nightly reflections, Tahajjud prayers in the Haram, and guided history circles.',
      },
      {
        day: 'Day 11–12',
        title: 'Tawaf al-Wada & Journey Home',
        description: 'Farewell tawaf followed by private VIP chauffeur transfer to King Abdulaziz International Airport.',
      },
    ],
    included: [
      '5-Star Luxury Accommodations in Makkah & Madinah',
      'Daily curated breakfast & gourmet half-board options',
      'Private first-class Haramain rail & private vehicle transfers',
      'All Umrah visa approvals, Nusuk appointments, and insurance',
      '24/7 TravelWithGlamz Dedicated Concierge on the ground',
    ],
    tier: 'Platinum',
  },
  {
    id: 'alaqsa-history',
    title: 'Al-Aqsa',
    subtitle: 'A Journey Through History',
    category: 'heritage',
    location: 'Jordan, Petra & Jerusalem (Al-Aqsa)',
    duration: '10 Days / 9 Nights',
    season: 'Spring / Autumn 2026',
    image: alaqsaCardImg,
    highlights: [
      'Prayers in Al-Aqsa Mosque and the Dome of the Rock',
      'Exploration of the ancient sandstone wonder of Petra in Jordan',
      'Spiritual historical walking tours through Old Jerusalem',
      'Ziyarah to the resting places of revered prophets in Jordan & Palestine',
    ],
    description:
      'Discover the rich history of Jerusalem, including Jordan, Petra and Al-Aqsa, on a journey of faith and discovery. Follow the footsteps of prophets through centuries of sacred legacy and timeless architectural marvels.',
    itinerary: [
      {
        day: 'Day 1–3',
        title: 'Arrival in Amman & Prophetic Jordan',
        description: 'Explore Amman historical citadel, the cave of the Seven Sleepers (Ashab al-Kahf), and panoramic vistas of the Jordan Valley from Mount Nebo.',
      },
      {
        day: 'Day 4–5',
        title: 'Petra — The Sandstone Wonder & Wadi Rum',
        description: 'Walk through the dramatic Siq gorge to behold the Treasury in Petra, followed by sunset reflection across the desert landscapes of Jordan.',
      },
      {
        day: 'Day 6–9',
        title: 'Jerusalem & Al-Aqsa Compound',
        description: 'Cross the border with dedicated VIP border assistance into Jerusalem. Daily prayers in Masjid al-Aqsa and the Dome of the Rock, walking through the historic quarters.',
      },
      {
        day: 'Day 10',
        title: 'Mount of Olives & Departure',
        description: 'Farewell visit overlooking the sacred skyline before transfer to Queen Alia International Airport.',
      },
    ],
    included: [
      'Curated 5-Star luxury hotels in Amman, Petra & Jerusalem',
      'Dedicated historians & bilingual scholars throughout',
      'VIP border-crossing facilitation and specialized entry permits',
      'All entry passes, private executive transportation, and gourmet dining',
    ],
    tier: 'Exclusive',
  },
  {
    id: 'jordan-land-of-prophets',
    title: 'Jordan',
    subtitle: 'Land of the Prophets',
    category: 'heritage',
    location: 'Amman, Dead Sea & Jordan Valley',
    duration: '5 Days / 4 Nights',
    season: 'Year-Round Available',
    image: jordanPanelImg,
    highlights: [
      'Cave of the Sleepers (Ashab al-Kahf)',
      'Mount Nebo overlooking the Promised Land',
      'Tombs of the venerable Companions (Sahabah)',
      'Luxury retreat along the serene Dead Sea coast',
    ],
    description:
      'Immerse in the sacred geography of Jordan, where countless prophets walked and rested. An enriching pilgrimage of reflection, peaceful scenery, and ancient history.',
    itinerary: [
      {
        day: 'Day 1–2',
        title: 'Amman Citadel & Historic Mosques',
        description: 'Arrival and private historical tours around ancient Philadelphia and Islamic landmarks.',
      },
      {
        day: 'Day 3–4',
        title: 'Mu’tah Battlegrounds & Prophet Tombs',
        description: 'Ziyarah to the resting sites of Ja’far ibn Abi Talib, Zayd ibn Harithah, and Abdullah ibn Rawahah.',
      },
      {
        day: 'Day 5',
        title: 'Jordan River Valley & Farewell',
        description: 'Quiet contemplation along the lush Jordan Valley before departure.',
      },
    ],
    included: [
      '5-Star luxury accommodation in Amman & Dead Sea',
      'Private air-conditioned chauffeur throughout',
      'Certified historian and Seerah companion',
    ],
    tier: 'Signature',
  },
  {
    id: 'petra-timeless-wonder',
    title: 'Petra',
    subtitle: 'A Timeless Wonder',
    category: 'heritage',
    location: 'Wadi Musa & Petra Sandstone Canyon',
    duration: '4 Days / 3 Nights',
    season: 'Autumn / Spring',
    image: petraPanelImg,
    highlights: [
      'Private archaeological access through the Siq gorge',
      'The Treasury (Al-Khazneh) & the High Place of Sacrifice',
      'Stargazing dinner beneath sandstone mountain cliffs',
      'Bedouin hospitality and traditional tea ceremonies',
    ],
    description:
      'Carved directly into red sandstone rock over two thousand years ago, Petra stands as one of the world’s most magnificent historical wonders, reminding pilgrims of the civilizations that flourished before us.',
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in Wadi Musa',
        description: 'Check-in to your luxury resort nestled against the cliffs of Petra.',
      },
      {
        day: 'Day 2',
        title: 'The Treasury & Royal Tombs',
        description: 'A full guided journey through the winding canyon to the monumental facade.',
      },
      {
        day: 'Day 3–4',
        title: 'The Monastery (Ad-Deir) & Departure',
        description: 'Hike to the monumental Monastery with panoramic desert views.',
      },
    ],
    included: [
      'Mövenpick Resort Petra or luxury eco-camp',
      'All archaeological entry passes and horse carriage transfers',
      'Private expert historian guide',
    ],
    tier: 'Exclusive',
  },
  {
    id: 'alaqsa-place-of-legacy',
    title: 'Al-Aqsa',
    subtitle: 'A Place of Legacy',
    category: 'heritage',
    location: 'Old City, Jerusalem',
    duration: '7 Days / 6 Nights',
    season: 'Spring / Autumn 2026',
    image: alaqsaColonnadeImg,
    highlights: [
      'Prayers in the ancient stone courtyards of Al-Aqsa',
      'Qubbat As-Sakhrah (Dome of the Rock) architectural study',
      'Mount of Olives & panoramic vista of the Old City',
      'Guided historical walks through the Old Quarters',
    ],
    description:
      'Step into the sanctuary blessed across generations. A profound pilgrimage connecting you to the prophets of the past and the enduring spirit of Al-Quds.',
    itinerary: [
      {
        day: 'Day 1–2',
        title: 'Arrival & First Steps in Al-Aqsa',
        description: 'Private hotel check-in within walking distance of the historic gates. Evening prayers in the compound.',
      },
      {
        day: 'Day 3–5',
        title: 'The Sacred Enclosure & Ancient Libraries',
        description: 'Special guided visits to the Marwani prayer hall, Old Al-Aqsa beneath the ground, and historic Islamic libraries.',
      },
      {
        day: 'Day 6–7',
        title: 'Bab Ar-Rahmah, Mount of Olives & Departure',
        description: 'Ziyarah to historic cemeteries, panoramic reflections, and private airport transfer.',
      },
    ],
    included: [
      '5-Star luxury hotel in Jerusalem close to the Old City',
      'All permit arrangements and VIP escort',
      'Bespoke daily spiritual lectures and scholarly insights',
    ],
    tier: 'Platinum',
  },
];
