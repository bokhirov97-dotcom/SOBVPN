
export interface Plan {
  id: number;
  name: string;
  durationDays: number;
  price: number;
  pricePerMonth?: number;
  features: string[];
  isPrimary?: boolean;
  paymentLink?: string;
  dataLimitGb?: number; // Data limit for Marzban
}

export interface MarzbanUser {
  username: string;
  subscriptionUrl: string;
  dataUsedGb: number;
  expiresAt: string; // ISO date string
  ips: string[]; // List of assigned IP addresses
}

export type ToastType = 'success' | 'error' | 'info';

export interface ToastMessage {
  id: number;
  message: string;
  type: ToastType;
}

export interface PendingPayment {
  plan: Plan;
  type: 'new' | 'renewal';
}
