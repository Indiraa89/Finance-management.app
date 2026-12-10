import { Budget, Transaction } from '../types/AppTypes';
import { addDays, parseDate, todayStr, MONTHS, WEEKDAYS } from './date';

export type Range = 'Week' | 'Month' | 'Year';

export function periodContains(period: Budget['period'], date: string, today = todayStr()): boolean {
  if (date > today) return false;
  if (period === 'Weekly') return date >= addDays(today, -6);
  if (period === 'Monthly') return date.slice(0, 7) === today.slice(0, 7);
  return date.slice(0, 4) === today.slice(0, 4);
}

export function budgetTxs(b: Budget, txs: Transaction[]): Transaction[] {
  return txs.filter((t) => t.type === 'expense' && t.category === b.category && periodContains(b.period, t.date));
}

export function budgetSpent(b: Budget, txs: Transaction[]): number {
  return budgetTxs(b, txs).reduce((s, t) => s + t.amount, 0);
}

export function monthTotals(txs: Transaction[], today = todayStr()) {
  const ym = today.slice(0, 7);
  let income = 0;
  let expense = 0;
  txs.forEach((t) => {
    if (t.date.slice(0, 7) !== ym) return;
    if (t.type === 'income') income += t.amount;
    else expense += t.amount;
  });
  return { income, expense };
}

export function rangeTxs(txs: Transaction[], range: Range, today = todayStr()): Transaction[] {
  return txs.filter((t) => {
    if (t.date > today) return false;
    if (range === 'Week') return t.date >= addDays(today, -6);
    if (range === 'Month') return t.date.slice(0, 7) === today.slice(0, 7);
    return t.date.slice(0, 4) === today.slice(0, 4);
  });
}

export interface SeriesPoint {
  label: string;
  income: number;
  expense: number;
}

export function buildSeries(txs: Transaction[], range: Range, today = todayStr()): SeriesPoint[] {
  const inRange = rangeTxs(txs, range, today);
  let points: SeriesPoint[] = [];
  let keyOf: (t: Transaction) => number;

  if (range === 'Week') {
    const days = [6, 5, 4, 3, 2, 1, 0].map((i) => addDays(today, -i));
    points = days.map((d) => ({ label: WEEKDAYS[parseDate(d).getDay()], income: 0, expense: 0 }));
    keyOf = (t) => days.indexOf(t.date);
  } else if (range === 'Month') {
    const d = parseDate(today);
    const dim = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    points = Array.from({ length: Math.ceil(dim / 7) }, (_, i) => ({ label: `W${i + 1}`, income: 0, expense: 0 }));
    keyOf = (t) => Math.floor((Number(t.date.slice(8, 10)) - 1) / 7);
  } else {
    points = MONTHS.map((m) => ({ label: m.charAt(0), income: 0, expense: 0 }));
    keyOf = (t) => Number(t.date.slice(5, 7)) - 1;
  }

  inRange.forEach((t) => {
    const k = keyOf(t);
    if (k < 0 || k >= points.length) return;
    if (t.type === 'income') points[k].income += t.amount;
    else points[k].expense += t.amount;
  });
  return points;
}

export function categoryBreakdown(txs: Transaction[]): { name: string; value: number }[] {
  const map: Record<string, number> = {};
  txs.filter((t) => t.type === 'expense').forEach((t) => {
    map[t.category] = (map[t.category] ?? 0) + t.amount;
  });
  return Object.keys(map)
    .map((name) => ({ name, value: map[name] }))
    .sort((a, b) => b.value - a.value);
}

export const byDateDesc = (a: Transaction, b: Transaction) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0);
