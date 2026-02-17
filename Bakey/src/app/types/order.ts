// Type definitions for Kitchen Command Center

export type OrderStatus = 'pending' | 'in-progress' | 'done';
export type PaymentType = 'prepaid' | 'postpaid';
export type DeliveryMode = 'pickup' | 'delivery';
export type Occasion = 'birthday' | 'wedding' | 'anniversary' | 'party' | 'other';
export type Language = 'en' | 'hi' | 'kn' | 'te';

export interface Order {
  id: string;
  customerName: string;
  customerNameKey?: string; // Translation key for customer name
  cakeType: string;
  cakeTypeKey?: string; // Translation key for cake type
  size: string;
  deadline: Date;
  paymentType: PaymentType;
  transactionId?: string;
  isPaid: boolean;
  isRegularCustomer: boolean;
  deliveryMode: DeliveryMode;
  occasion: Occasion;
  status: OrderStatus;
  accepted: boolean | null; // null = pending, true = accepted, false = rejected
  createdAt: Date;
  priority: number; // Auto-calculated based on deadline and postponements
}

export interface User {
  email: string;
  name: string;
  firstName?: string;
  lastName?: string;
  password?: string;
}