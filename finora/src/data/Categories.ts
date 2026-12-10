import {
  Utensils, Car, ShoppingBag, Film, HeartPulse, GraduationCap, Receipt, Package,
  Briefcase, Laptop, Gift, TrendingUp, LucideIcon,
} from 'lucide-react-native';

export interface CategoryInfo {
  name: string;
  icon: LucideIcon;
  color: string;
}

export const EXPENSE_CATEGORIES: CategoryInfo[] = [
  { name: 'Food', icon: Utensils, color: '#F97316' },
  { name: 'Transport', icon: Car, color: '#3B82F6' },
  { name: 'Shopping', icon: ShoppingBag, color: '#EC4899' },
  { name: 'Entertainment', icon: Film, color: '#8B5CF6' },
  { name: 'Health', icon: HeartPulse, color: '#EF4444' },
  { name: 'Education', icon: GraduationCap, color: '#14B8A6' },
  { name: 'Bills', icon: Receipt, color: '#EAB308' },
  { name: 'Other', icon: Package, color: '#64748B' },
];

export const INCOME_CATEGORIES: CategoryInfo[] = [
  { name: 'Salary', icon: Briefcase, color: '#22C55E' },
  { name: 'Freelance', icon: Laptop, color: '#06B6D4' },
  { name: 'Gift', icon: Gift, color: '#EC4899' },
  { name: 'Investment', icon: TrendingUp, color: '#8B5CF6' },
  { name: 'Other', icon: Package, color: '#64748B' },
];

export const EXPENSE_NAMES = EXPENSE_CATEGORIES.map((c) => c.name);

export function getCategory(name: string): CategoryInfo {
  return (
    EXPENSE_CATEGORIES.find((c) => c.name === name) ??
    INCOME_CATEGORIES.find((c) => c.name === name) ??
    EXPENSE_CATEGORIES[EXPENSE_CATEGORIES.length - 1]
  );
}

export const PAYMENT_METHODS = ['Card', 'Cash', 'Bank Transfer', 'Mobile Pay'];
export const SAVINGS_SOURCES = ['Main balance', 'Cash', 'Salary', 'Gift', 'Other'];
export const PERIODS = ['Weekly', 'Monthly', 'Yearly'] as const;
