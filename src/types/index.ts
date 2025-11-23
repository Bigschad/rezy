export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  surface: number;
  rooms: number;
  bedrooms: number;
  bathrooms: number;
  address: string;
  city: string;
  zipCode: string;
  type: 'apartment' | 'house' | 'studio' | 'loft' | 'commercial';
  transactionType: 'sale' | 'rent';
  images: string[];
  features: string[];
  energyClass: string;
  yearBuilt: number;
  floor?: number;
  hasElevator?: boolean;
  hasParking?: boolean;
  hasBalcony?: boolean;
  hasTerrace?: boolean;
  hasGarden?: boolean;
  virtualTourUrl?: string;
  ownerId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  type: 'owner' | 'tenant' | 'agent';
  createdAt: Date;
}

export interface ValuationRequest {
  id: string;
  propertyType: string;
  surface: number;
  rooms: number;
  address: string;
  city: string;
  zipCode: string;
  condition: 'new' | 'good' | 'renovation';
  features: string[];
  estimatedValue?: number;
  createdAt: Date;
}

export interface SolvencyCheck {
  id: string;
  tenantId: string;
  monthlyIncome: number;
  employmentType: 'cdi' | 'cdd' | 'freelance' | 'student' | 'retired';
  employmentDuration: number;
  hasGuarantor: boolean;
  guarantorIncome?: number;
  score: number;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: Date;
}

export interface ContactRequest {
  id: string;
  propertyId: string;
  senderId: string;
  receiverId: string;
  message: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: Date;
}
