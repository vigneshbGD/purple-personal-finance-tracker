export enum TransactionType {
  INCOME = 'INCOME',
  EXPENSE = 'EXPENSE',
}

export enum Frequency {
  MONTHLY = 'MONTHLY',
  YEARLY = 'YEARLY',
}

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  account: string;
  description: string;
  date: string; // ISO string format
}

export interface RecurringTransaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  account: string;
  description: string;
  frequency: Frequency;
  startDate: string; // ISO string format
  nextDueDate: string; // ISO string format
}


export interface Account {
  id:string;
  name: string;
}

export interface User {
  name: string;
  email: string;
}

export interface Budget {
  category: string;
  amount: number;
}

export interface AppNotification {
  id: string;
  message: string;
  type: 'warning' | 'error';
}

export enum AppState {
  SIGN_UP,
  PIN_SETUP,
  LOCKED,
  UNLOCKED,
}

export enum View {
  DASHBOARD,
  TRANSACTIONS,
  ACCOUNTS,
  CATEGORIES,
  BUDGETS,
  RECURRING,
  SETTINGS,
}