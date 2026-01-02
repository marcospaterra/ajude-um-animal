
export enum CampaignStatus {
  ACTIVE = 'ACTIVE',
  URGENT = 'URGENT',
  COMPLETED = 'COMPLETED'
}

export enum UserType {
  DONOR = 'DONOR',
  PROTECTOR = 'PROTECTOR',
  ADMIN = 'ADMIN'
}

export interface User {
  id: string;
  name: string;
  email: string;
  type: UserType;
  avatar?: string;
  verified?: boolean;
}

export interface Campaign {
  id: string;
  title: string;
  description: string;
  animalName: string;
  animalType: 'DOG' | 'CAT';
  targetAmount: number;
  currentAmount: number;
  status: CampaignStatus;
  location: string;
  imageUrl: string;
  protectorId: string;
  protectorName: string;
  createdAt: string;
}

export interface TransparencyReport {
  id: string;
  campaignId: string;
  description: string;
  date: string;
  attachments: string[]; // URLs for receipts/photos
  amountSpent: number;
}

export interface Donation {
  id: string;
  campaignId: string;
  amount: number;
  date: string;
  donorName: string;
  paymentMethod: 'PIX' | 'CREDIT_CARD' | 'BOLETO';
  isRecurring: boolean;
}
