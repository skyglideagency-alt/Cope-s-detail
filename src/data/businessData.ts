import { ServicePackage, VehicleType, BeforeAfterPair, ReviewItem } from '../types';
import copes1 from '../assets/images/copes1.jpg';
import copes2 from '../assets/images/copes2.jpg';
import copes3 from '../assets/images/copes3.jpg';
import copes4 from '../assets/images/copes4.jpg';
import copes5 from '../assets/images/copes5.jpg';
import copes6 from '../assets/images/copes6.jpg';
import copes9 from '../assets/images/copes9.jpg';
import truckDashAfter from '../assets/images/truck_dash_after_1785697001996.jpg';

export const BUSINESS_INFO = {
  name: "Cope's Auto Detail",
  owner: "Cope",
  tagline: "Mobile Detailing Anywhere — We Beat The Competition's Prices!",
  experienceYears: "10+",
  followers: "201",
  reviewsCount: "26+",
  rating: 5.0,
  phone: "+1 765-634-7056",
  phoneRaw: "17656347056",
  email: "cope765@gmail.com",
  messengerUrl: "https://m.me/copesautodetail",
  location: "MOBILE DETAILING ANYWHERE",
  cityStateZip: "Muncie, IN, United States, 47303",
  categoriesCovered: ["Vehicle", "Aircraft", "Boat"],
  hours: "Mon-Sat: 8:00 AM - 7:00 PM (Mobile Service)",
  guarantee: "We beat competitor pricing with superior quality results guaranteed!"
};

export const VEHICLE_TYPES: VehicleType[] = [
  {
    id: 'sedan',
    name: 'Sedan / Coupe',
    iconName: 'Car',
    priceMultiplier: 1.0,
    description: 'Compact & full-size passenger cars'
  },
  {
    id: 'muscle',
    name: 'Muscle / Sports Car',
    iconName: 'Flame',
    priceMultiplier: 1.15,
    description: 'High performance & show vehicles'
  },
  {
    id: 'suv',
    name: 'SUV / Crossover',
    iconName: 'Shield',
    priceMultiplier: 1.25,
    description: 'Mid-size & 3-row family SUVs'
  },
  {
    id: 'truck',
    name: 'Truck / Large Van',
    iconName: 'Truck',
    priceMultiplier: 1.35,
    description: 'Pickups, work trucks & large vans'
  },
  {
    id: 'boat',
    name: 'Boat / Aircraft',
    iconName: 'Anchor',
    priceMultiplier: 1.6,
    description: 'Marine craft & private aviation'
  }
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'full-detail',
    name: 'The Ultimate Full Detail',
    category: 'full',
    basePrice: 160,
    estimatedTime: '3.5 - 4.5 Hours',
    popular: true,
    badge: 'BEST VALUE',
    description: 'Complete bumper-to-bumper interior deep clean & exterior high-gloss paint revival right in your driveway.',
    features: [
      'Foam Cannon Wash & Microfiber Hand Drying',
      'Clay Bar Treatment & High Gloss Wax/Sealant',
      'Full Interior Vacuum & Hot Extraction Carpet Shampoo',
      'Deep Leather Conditioning & Vinyl UV Protectant',
      'Wheel Barrels, Tires Cleaned & Satin Tire Dressing',
      'Streak-Free Glass & Mirror Polish (Inside & Out)'
    ]
  },
  {
    id: 'exterior-gloss',
    name: 'Exterior Ceramic Gloss & Paint Wash',
    category: 'exterior',
    basePrice: 95,
    estimatedTime: '1.5 - 2 Hours',
    description: 'Meticulous exterior wash removing road grime, brake dust, and applying slick hydrophobic ceramic shine.',
    features: [
      'Two-Bucket Safe Scratch-Free Hand Wash',
      'Iron Decontamination & Bug Removal',
      'Hydrophobic SiO2 Spray Ceramic Sealant (6-Month Protection)',
      'Rim Deep Clean, Wheel Wells & Premium Tire Gloss',
      'Exhaust Tip Polishing & Exterior Glass Cleaning'
    ]
  },
  {
    id: 'interior-revival',
    name: 'Interior Sanctuary Revival',
    category: 'interior',
    basePrice: 110,
    estimatedTime: '2 - 2.5 Hours',
    description: 'Total interior deep sanitation, stain removal, pet hair extraction, and odor elimination.',
    features: [
      'Blow-Out All Cracks, Crevices & Air Vents with Compressed Air',
      'Deep Carpet & Upholstery Hot Water Extraction',
      'Stain & Heavy Dirt Removal (Seats, Floor Mats, Headliner)',
      'Leather Cleaning & Premium pH-Balanced Conditioning',
      'Dashboard, Console & Door Panel UV Matt Protectant',
      'Odor Neutralization & Fresh Cabin Fragrance'
    ]
  },
  {
    id: 'ceramic-paint',
    name: 'Paint Correction & Ceramic Coating',
    category: 'specialty',
    basePrice: 290,
    estimatedTime: '5 - 7 Hours',
    badge: 'SHOWROOM SHINE',
    description: 'Single-stage polish removing up to 80% of swirl marks & light scratches, topped with ceramic protection.',
    features: [
      'Complete Paint Decontamination & Clay Bar Treatment',
      '1-Stage Machine Compound & Dual-Action Polish',
      'Enhance Gloss Depth & Remove Swirl Marks',
      'Long-Term Hydrophobic Ceramic Coating Application',
      'Comprehensive Paint Inspection & Paint Meter Check'
    ]
  },
  {
    id: 'headlight-engine',
    name: 'Headlight Restoration & Engine Bay',
    category: 'specialty',
    basePrice: 75,
    estimatedTime: '1 Hour',
    description: 'Restore cloudy oxidized headlights back to crystal clarity and detail your engine bay to show condition.',
    features: [
      'Multi-Stage Wet Sanding on Yellowed Headlights',
      'UV Protective Clear Coat Sealant',
      'Safe Low-Pressure Engine Bay De-greasing & Steam',
      'Engine Plastic & Rubber Protective Dressing'
    ]
  }
];

export const INITIAL_BEFORE_AFTER_ITEMS: BeforeAfterPair[] = [
  {
    id: 'ba-1',
    title: 'Steering Wheel & Dashboard Detail',
    category: 'Interior Revival',
    vehicle: 'Nissan SUV',
    service: 'Interior Sanctuary Revival',
    beforeImage: copes2,
    afterImage: copes1,
    notes: 'Removed deep dust buildup from steering controls, gauge cluster & leather trim.'
  },
  {
    id: 'ba-2',
    title: 'Trunk Cargo Area Deep Carpet Extraction',
    category: 'Interior Revival',
    vehicle: 'Nissan SUV',
    service: 'Interior Sanctuary Revival',
    beforeImage: copes4,
    afterImage: copes3,
    notes: 'Full vacuum and hot extraction removed embedded debris, white specks & pet hair.'
  },
  {
    id: 'ba-3',
    title: 'Center Console & Shifter Deep Clean',
    category: 'Interior Revival',
    vehicle: 'Nissan SUV',
    service: 'The Ultimate Full Detail',
    beforeImage: copes6,
    afterImage: copes5,
    notes: 'Sanitized cup holders, drive selector dial, and restored glossy black panel finish.'
  },
  {
    id: 'ba-4',
    title: 'Truck Dashboard & Radio Stereo Sanitization',
    category: 'Interior Revival',
    vehicle: 'Ford Truck',
    service: 'Interior Sanctuary Revival',
    beforeImage: copes9,
    afterImage: truckDashAfter,
    notes: 'Blow-out of air vents and full dashboard dust removal with UV protective finish.'
  }
];

export const REVIEWS_DATA: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Marcus T.',
    rating: 5,
    date: '3 days ago',
    comment: 'Cope came right to my driveway in Muncie and made my Challenger look better than the day I bought it from the dealership! His prices beat everywhere else in town. 10/10 recommend!',
    vehicle: 'Dodge Challenger',
    verified: true
  },
  {
    id: 'rev-2',
    author: 'Sarah L.',
    rating: 5,
    date: '1 week ago',
    comment: 'With 3 kids and a dog, my SUV interior was a nightmare. Cope spent hours working on it and got every single stain out of the carpets and leather. Smells brand new!',
    vehicle: 'Ford Explorer SUV',
    verified: true
  },
  {
    id: 'rev-3',
    author: 'Jason K.',
    rating: 5,
    date: '2 weeks ago',
    comment: 'Super convenient mobile service! Didn’t have to leave my house. He brought his own equipment and water setup. Ceramic coating shine is unreal.',
    vehicle: 'Chevy Silverado 1500',
    verified: true
  }
];
