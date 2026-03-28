export type SubscriptionFrequency = 'daily' | 'weekly' | 'monthly' | 'yearly';
export type SubscriptionStatus = 'active' | 'cancelled' | 'expired';
export type SubscriptionCategory =
  | 'sports'
  | 'news'
  | 'entertainment'
  | 'lifestyle'
  | 'technology'
  | 'finance'
  | 'politics'
  | 'other';
export type Currency = 'USD' | 'EUR' | 'GBP';

export interface Subscription {
  _id: string;
  name: string;
  price: number;
  currency: Currency;
  frequency: SubscriptionFrequency;
  category: SubscriptionCategory;
  paymentMethod: string;
  status: SubscriptionStatus;
  startDate: string;
  renewalDate: string;
  user: string | { name: string; email: string };
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateSubscriptionRequest {
  name: string;
  price: number;
  currency?: Currency;
  frequency: SubscriptionFrequency;
  category: SubscriptionCategory;
  paymentMethod: string;
  startDate: string;
}

export interface UpdateSubscriptionRequest {
  name?: string;
  price?: number;
  currency?: Currency;
  frequency?: SubscriptionFrequency;
  category?: SubscriptionCategory;
  paymentMethod?: string;
  status?: SubscriptionStatus;
  startDate?: string;
}

export interface UpcomingRenewal {
  _id: string;
  name: string;
  renewalDate: string;
  status: SubscriptionStatus;
  user: {
    name: string;
    email: string;
  };
}
