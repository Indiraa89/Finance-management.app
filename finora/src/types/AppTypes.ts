export type TxType = 'income' | 'expense';
export type Period = 'Weekly' | 'Monthly' | 'Yearly';
export type CurrencyCode = 'USD' | 'EUR' | 'KZT';

/** All money amounts are stored in USD (base currency). Display currency is converted on the fly. */
export interface Transaction {
  id: string;
  type: TxType;
  title: string;
  amount: number;
  category: string;
  date: string; // YYYY-MM-DD
  method: string;
  note: string;
  recurringId?: string;
}

export interface Budget {
  id: string;
  name: string;
  limit: number;
  period: Period;
  category: string;
}

export interface Contribution {
  id: string;
  amount: number;
  source: string;
  date: string;
}

export interface Goal {
  id: string;
  name: string;
  target: number;
  current: number;
  deadline: string;
  history: Contribution[];
}

export interface AppNotification {
  id: string;
  kind: 'spending' | 'budget' | 'reminder';
  title: string;
  body: string;
  createdAt: string; // ISO datetime
  read: boolean;
}

export interface Settings {
  theme: 'light' | 'dark';
  currency: CurrencyCode;
  language: string;
  notifySpending: boolean;
  notifyBudget: boolean;
  notifyReminders: boolean;
  biometrics: boolean;
}

export interface Account {
  name: string;
  email: string;
  password: string; // DEMO ONLY: stored locally in plain text
  photo?: string;
}

export type Frequency = 'Weekly' | 'Monthly' | 'Yearly';

export interface Recurring {
  id: string;
  title: string;
  amount: number;
  type: TxType;
  category: string;
  method: string;
  frequency: Frequency;
  nextDate: string;
  note: string;
}

/** kind 'owe' = I owe this person, 'owed' = this person owes me */
export interface Debt {
  id: string;
  person: string;
  kind: 'owe' | 'owed';
  total: number;
  paid: number;
  dueDate: string;
  note: string;
  payments: Contribution[];
}

export interface FeedbackItem {
  id: string;
  rating: number;
  text: string;
  createdAt: string;
}

export interface Data {
  transactions: Transaction[];
  budgets: Budget[];
  goals: Goal[];
  notifications: AppNotification[];
  settings: Settings;
  openingBalance: number;
  recurring: Recurring[];
  debts: Debt[];
  feedback: FeedbackItem[];
}
