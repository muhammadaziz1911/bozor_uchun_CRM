export enum UserRole {
  ADMIN = 'ADMIN',
  CASHIER = 'CASHIER',
  OPERATOR = 'OPERATOR'
}

export interface User {
  id: string;
  username: string;
  role: UserRole;
  fullName: string;
}

export enum PaymentMethod {
  CASH = 'CASH',
  CARD = 'CARD',
  DEBT = 'DEBT',
  CLICK = 'CLICK',
  PAYME = 'PAYME'
}

export interface Product {
  id: string;
  name: string;
  barcode: string;
  cost: number; // Tannarx
  price: number; // Sotuv narxi
  stock: number; // Qoldiq
  minLimit: number; // Minimal limit
  category: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface SaleItem {
  productId: string;
  productName: string;
  quantity: number;
  priceAtSale: number;
  costAtSale: number;
}

export interface Sale {
  id: string;
  date: string;
  cashierId: string;
  totalAmount: number;
  paymentMethod: PaymentMethod;
  items: SaleItem[];
}

// The dynamic dictionary for all UI strings
export interface AppStrings {
  [key: string]: string;
}

export interface AnalyticsData {
  date: string;
  revenue: number;
  profit: number;
}