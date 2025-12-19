// export interface Category {
//   id: number;
//   name?: string;
// }

import { Order } from "./order.model";

// export enum TransactionType {
//   INCOME = 'INCOME',
//   EXPENSE = 'EXPENSE'
// }

// export interface Transaction {
//   id?: number;
//   type: TransactionType;
//   amount: number;
//   description: string;
//   date: string | Date;
//   category?: Category | null;
// }

// export type TransactionType = 'INCOME' | 'EXPENSE';

// export interface Category {
//   id: number;
//   name?: string;
// }

// export interface OrderRef {
//   id?: number;
//   customerName?: string;
// }

// export interface Transaction {
//   id?: number;
//   type: TransactionType;
//   amount: number;
//   description: string;
//   date: string; // ISO date string (yyyy-mm-dd)
//   category?: Category | null;
//   order?: Order; 

// }

export interface Category {
  id: number;
  name?: string;
}

export enum TransactionType {
  INCOME = 'INCOME',
  EXPENSE = 'EXPENSE'
}

export interface Transaction {
  id?: number;
  type: TransactionType;
  amount: number;
  description: string;
  date: string | Date;
  category?: Category | null;
  customerName?: string; // 👈 NEW: store customer name for income transactions
}
