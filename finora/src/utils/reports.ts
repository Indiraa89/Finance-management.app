import { Recurring, Transaction } from '../types/AppTypes';
import { addDays, MONTHS, parseDate, todayStr, WEEKDAYS } from './date';
import { SeriesPoint } from './finance';

export const totals = (txs: Transaction[]) => {
  const income = txs.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expense = txs.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  return { income, expense, net: income - expense };
};

export const txsInMonth = (txs: Transaction[], ym: string) => txs.filter((t) => t.date.slice(0, 7) === ym);
export const txsBetween = (txs: Transaction[], start: string, end: string) => txs.filter((t) => t.date >= start && t.date <= end);

/** Weeks counted backwards from today: offset 0 = last 7 days, 1 = the 7 days before that, ... */
export function weekBounds(offset: number) {
  const end = addDays(todayStr(), -7 * offset);
  return { start: addDays(end, -6), end };
}

export function sumByCategory(txs: Transaction[], type: 'income' | 'expense') {
  const map: Record<string, number> = {};
  txs.filter((t) => t.type === type).forEach((t) => {
    map[t.category] = (map[t.category] ?? 0) + t.amount;
  });
  return Object.keys(map).map((name) => ({ name, value: map[name] })).sort((a, b) => b.value - a.value);
}

export function sumByMethod(txs: Transaction[]) {
  const map: Record<string, { income: number; expense: number }> = {};
  txs.forEach((t) => {
    const m = map[t.method] ?? { income: 0, expense: 0 };
    if (t.type === 'income') m.income += t.amount;
    else m.expense += t.amount;
    map[t.method] = m;
  });
  return Object.keys(map).map((name) => ({ name, ...map[name], net: map[name].income - map[name].expense }));
}

export const monthlyEquivalent = (r: Recurring) =>
  r.frequency === 'Weekly' ? (r.amount * 52) / 12 : r.frequency === 'Monthly' ? r.amount : r.amount / 12;

export const clamp01 = (n: number) => Math.max(0, Math.min(1, n));

export function daySeries(txs: Transaction[], start: string, end: string): SeriesPoint[] {
  const pts: SeriesPoint[] = [];
  for (let d = start; d <= end; d = addDays(d, 1)) {
    const dayTxs = txs.filter((t) => t.date === d);
    const t = totals(dayTxs);
    pts.push({ label: WEEKDAYS[parseDate(d).getDay()], income: t.income, expense: t.expense });
  }
  return pts;
}

export function yearSeries(txs: Transaction[], year: string): SeriesPoint[] {
  return MONTHS.map((m, i) => {
    const key = `${year}-${String(i + 1).padStart(2, '0')}`;
    const t = totals(txs.filter((x) => x.date.slice(0, 7) === key));
    return { label: m.charAt(0), income: t.income, expense: t.expense };
  });
}
