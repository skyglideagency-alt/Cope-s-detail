export interface ServicePackage {
  id: string;
  name: string;
  category: 'exterior' | 'interior' | 'full' | 'specialty';
  description: string;
  basePrice: number;
  estimatedTime: string;
  features: string[];
  popular?: boolean;
  badge?: string;
}

export interface VehicleType {
  id: string;
  name: string;
  iconName: string;
  priceMultiplier: number;
  description: string;
}

export interface BeforeAfterPair {
  id: string;
  title: string;
  category: string;
  vehicle: string;
  service: string;
  beforeImage: string;
  afterImage: string;
  notes?: string;
  isCustom?: boolean;
  timestamp?: string;
}

export interface LeadSubmission {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  email: string;
  vehicleType: string;
  packageId: string;
  packageName: string;
  addOns: string[];
  serviceLocation: string;
  preferredDate: string;
  notes: string;
  estimatedPrice: number;
  status: 'new' | 'contacted' | 'booked';
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  vehicle: string;
  verified: boolean;
}
