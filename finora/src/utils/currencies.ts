import { CurrencyCode } from '../types/AppTypes';

/** DEMO exchange rates relative to USD. Not live data. */
export const CURRENCIES: Record<CurrencyCode, { symbol: string; rate: number; decimals: number; name: string }> = {
  USD: { symbol: '$', rate: 1, decimals: 2, name: 'US Dollar' },
  EUR: { symbol: '€', rate: 0.92, decimals: 2, name: 'Euro' },
  KZT: { symbol: '₸', rate: 480, decimals: 0, name: 'Kazakhstani Tenge' },
};

export const LANGUAGES = ['English', 'Русский', 'Қазақша'];
