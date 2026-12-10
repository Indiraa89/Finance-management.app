import { CURRENCIES } from './currencies';
import { CurrencyCode } from '../types/AppTypes';

export function formatNumber(n: number, decimals: number): string {
  const fixed = Math.abs(n).toFixed(decimals);
  const [int, frac] = fixed.split('.');
  const withCommas = int.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return frac ? `${withCommas}.${frac}` : withCommas;
}

/** Format a base (USD) amount in the selected currency. */
export function formatMoney(base: number, currency: CurrencyCode, withSign = false): string {
  const c = CURRENCIES[currency];
  const v = base * c.rate;
  const sign = v < 0 ? '-' : withSign ? '+' : '';
  return `${sign}${c.symbol}${formatNumber(v, c.decimals)}`;
}

export function parseAmount(s: string): number | null {
  const n = Number(s.trim().replace(',', '.'));
  return Number.isFinite(n) && n > 0 ? n : null;
}

export const newId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
