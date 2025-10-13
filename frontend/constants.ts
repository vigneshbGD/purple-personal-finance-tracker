import { Account } from './types';

export const DEFAULT_EXPENSE_CATEGORIES: string[] = [
  'Food',
  'Travel',
  'Entertainment',
  'Subscription',
  'Shopping',
  'Utilities',
  'Health',
  'Other',
];

export const DEFAULT_INCOME_CATEGORIES: string[] = [
  'Salary',
  'Business Income',
  'Interest',
  'Gifts',
  'Other',
];

export const DEFAULT_ACCOUNTS: Account[] = [
  { id: 'acc-1', name: 'Bank Account' },
  { id: 'acc-2', name: 'Cash' },
];

export const CURRENCY_SYMBOL = '₹';
