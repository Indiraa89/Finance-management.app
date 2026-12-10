import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import {
  Account, AppNotification, Budget, Data, Debt, FeedbackItem, Goal, Recurring, Settings, Transaction,
} from '../types/AppTypes';
import { darkColors, lightColors, Palette } from '../theme/colors';
import { CURRENCIES } from '../utils/currencies';
import { formatMoney, newId } from '../utils/format';
import { addDays, addMonths, todayStr } from '../utils/date';
import { budgetSpent, monthTotals, periodContains } from '../utils/finance';
import { loadJSON, removeKey, saveJSON } from '../services/storageService';
import {
  getAccounts, loginAccount, registerAccount, SESSION_KEY, updateAccount,
} from '../services/authService';
import { authenticate } from '../services/biometricService';
import { DEFAULT_SETTINGS, seedData } from '../data/seed';

const DATA_KEY = 'fm_data_v1';

interface Ctx {
  ready: boolean;
  user: Account | null;
  transactions: Transaction[];
  budgets: Budget[];
  goals: Goal[];
  notifications: AppNotification[];
  settings: Settings;
  colors: Palette;
  isDark: boolean;
  symbol: string;
  fmt: (base: number, withSign?: boolean) => string;
  toBase: (display: number) => number;
  toDisplay: (base: number) => number;
  balance: number;
  monthIncome: number;
  monthExpense: number;
  totalSaved: number;
  unread: number;
  recurring: Recurring[];
  debts: Debt[];
  feedback: FeedbackItem[];
  register: (name: string, email: string, password: string) => Promise<string | null>;
  login: (email: string, password: string, remember: boolean) => Promise<string | null>;
  logout: () => Promise<void>;
  updateProfile: (p: { name: string; email: string; photo?: string }) => Promise<string | null>;
  changePassword: (current: string, next: string) => Promise<string | null>;
  addTransaction: (t: Omit<Transaction, 'id'>) => void;
  updateTransaction: (t: Transaction) => void;
  deleteTransaction: (id: string) => void;
  addBudget: (b: Omit<Budget, 'id'>) => void;
  updateBudget: (b: Budget) => void;
  deleteBudget: (id: string) => void;
  addGoal: (g: { name: string; target: number; current: number; deadline: string }) => void;
  updateGoal: (id: string, patch: Partial<Pick<Goal, 'name' | 'target' | 'deadline'>>) => void;
  deleteGoal: (id: string) => void;
  addSavings: (goalId: string, amount: number, source: string, date: string) => void;
  markRead: (id: string) => void;
  markAllRead: () => void;
  clearNotifications: () => void;
  updateSettings: (p: Partial<Settings>) => void;
  resetDemoData: () => void;
  addRecurring: (r: Omit<Recurring, 'id'>) => void;
  updateRecurring: (r: Recurring) => void;
  deleteRecurring: (id: string) => void;
  payRecurring: (id: string) => void;
  addDebt: (d: { person: string; kind: Debt['kind']; total: number; dueDate: string; note: string }) => void;
  deleteDebt: (id: string) => void;
  addDebtPayment: (id: string, amount: number, date: string) => void;
  addFeedback: (rating: number, text: string) => void;
  importData: (json: string) => string | null;
  clearData: (scope: 'transactions' | 'all') => void;
}

const AppContext = createContext<Ctx | null>(null);

export function useApp(): Ctx {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>');
  return ctx;
}

const note = (kind: AppNotification['kind'], title: string, body: string): AppNotification => ({
  id: newId(), kind, title, body, createdAt: new Date().toISOString(), read: false,
});

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [data, setData] = useState<Data>(() => seedData());
  const [user, setUser] = useState<Account | null>(null);
  const loaded = useRef(false);

  // ---- bootstrap: load data + restore session ----
  useEffect(() => {
    (async () => {
      const saved = await loadJSON<Data | null>(DATA_KEY, null);
      if (saved) setData({ ...seedData(), ...saved, settings: { ...DEFAULT_SETTINGS, ...saved.settings } });
      const accounts = await getAccounts();
      const session = await loadJSON<{ email: string; remember: boolean } | null>(SESSION_KEY, null);
      if (session && session.remember) {
        const acc = accounts.find((a) => a.email.toLowerCase() === session.email.toLowerCase());
        if (acc) {
          let ok = true;
          if (saved && saved.settings && saved.settings.biometrics) ok = await authenticate('Unlock Finora');
          if (ok) setUser(acc);
        }
      }
      loaded.current = true;
      setReady(true);
    })();
  }, []);

  // ---- persist data on every change ----
  useEffect(() => {
    if (loaded.current) saveJSON(DATA_KEY, data);
  }, [data]);

  const { transactions, budgets, goals, notifications, settings, openingBalance, recurring, debts, feedback } = data;
  const isDark = settings.theme === 'dark';
  const rate = CURRENCIES[settings.currency].rate;

  const fmt = (base: number, withSign = false) => formatMoney(base, settings.currency, withSign);
  const toBase = (v: number) => v / rate;
  const toDisplay = (base: number) => Math.round(base * rate * 100) / 100;

  const income = transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expense = transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const month = monthTotals(transactions);

  // ---- auth ----
  const persistSession = (email: string, remember: boolean) => saveJSON(SESSION_KEY, { email, remember });

  const register: Ctx['register'] = async (name, email, password) => {
    const acc: Account = { name: name.trim(), email: email.trim(), password };
    const err = await registerAccount(acc);
    if (err) return err;
    setUser(acc);
    await persistSession(acc.email, true);
    return null;
  };

  const login: Ctx['login'] = async (email, password, remember) => {
    const acc = await loginAccount(email, password);
    if (!acc) return 'Incorrect email or password';
    setUser(acc);
    await persistSession(acc.email, remember);
    return null;
  };

  const logout = async () => {
    setUser(null);
    await removeKey(SESSION_KEY);
  };

  const updateProfile: Ctx['updateProfile'] = async (p) => {
    if (!user) return 'Not signed in';
    const err = await updateAccount(user.email, { name: p.name.trim(), email: p.email.trim(), photo: p.photo });
    if (err) return err;
    setUser({ ...user, name: p.name.trim(), email: p.email.trim(), photo: p.photo });
    const session = await loadJSON<{ email: string; remember: boolean } | null>(SESSION_KEY, null);
    await persistSession(p.email.trim(), session ? session.remember : true);
    return null;
  };

  const changePassword: Ctx['changePassword'] = async (current, next) => {
    if (!user) return 'Not signed in';
    if (user.password !== current) return 'Current password is incorrect';
    const err = await updateAccount(user.email, { password: next });
    if (err) return err;
    setUser({ ...user, password: next });
    return null;
  };

  // ---- transactions ----
  const addTransaction: Ctx['addTransaction'] = (t) => {
    const tx: Transaction = { ...t, id: newId() };
    setData((prev) => {
      const txs = [tx, ...prev.transactions];
      const notes: AppNotification[] = [];
      const cur = prev.settings.currency;
      if (tx.type === 'expense') {
        if (prev.settings.notifyBudget) {
          prev.budgets
            .filter((b) => b.category === tx.category && periodContains(b.period, tx.date))
            .forEach((b) => {
              const before = budgetSpent(b, prev.transactions) / b.limit;
              const after = budgetSpent(b, txs) / b.limit;
              if (before < 1 && after >= 1) {
                notes.push(note('budget', `${b.name} budget exceeded`, `You passed your ${formatMoney(b.limit, cur)} limit.`));
              } else if (before < 0.8 && after >= 0.8) {
                notes.push(note('budget', `${b.name} budget at ${Math.round(after * 100)}%`, `Limit: ${formatMoney(b.limit, cur)}.`));
              }
            });
        }
        if (prev.settings.notifySpending) {
          notes.push(note('spending', 'Expense added', `${tx.title}: ${formatMoney(tx.amount, cur)} (${tx.category})`));
        }
      }
      return { ...prev, transactions: txs, notifications: [...notes, ...prev.notifications] };
    });
  };

  const updateTransaction: Ctx['updateTransaction'] = (t) =>
    setData((prev) => ({ ...prev, transactions: prev.transactions.map((x) => (x.id === t.id ? t : x)) }));

  const deleteTransaction: Ctx['deleteTransaction'] = (id) =>
    setData((prev) => ({ ...prev, transactions: prev.transactions.filter((x) => x.id !== id) }));

  // ---- budgets ----
  const addBudget: Ctx['addBudget'] = (b) => setData((prev) => ({ ...prev, budgets: [...prev.budgets, { ...b, id: newId() }] }));
  const updateBudget: Ctx['updateBudget'] = (b) =>
    setData((prev) => ({ ...prev, budgets: prev.budgets.map((x) => (x.id === b.id ? b : x)) }));
  const deleteBudget: Ctx['deleteBudget'] = (id) =>
    setData((prev) => ({ ...prev, budgets: prev.budgets.filter((x) => x.id !== id) }));

  // ---- goals ----
  const addGoal: Ctx['addGoal'] = (g) =>
    setData((prev) => ({
      ...prev,
      goals: [
        ...prev.goals,
        {
          id: newId(), name: g.name, target: g.target, current: g.current, deadline: g.deadline,
          history: g.current > 0 ? [{ id: newId(), amount: g.current, source: 'Initial amount', date: todayStr() }] : [],
        },
      ],
    }));

  const updateGoal: Ctx['updateGoal'] = (id, patch) =>
    setData((prev) => ({ ...prev, goals: prev.goals.map((g) => (g.id === id ? { ...g, ...patch } : g)) }));

  const deleteGoal: Ctx['deleteGoal'] = (id) =>
    setData((prev) => ({ ...prev, goals: prev.goals.filter((g) => g.id !== id) }));

  const addSavings: Ctx['addSavings'] = (goalId, amount, source, date) =>
    setData((prev) => {
      const goal = prev.goals.find((g) => g.id === goalId);
      if (!goal) return prev;
      const newCurrent = goal.current + amount;
      const goals = prev.goals.map((g) =>
        g.id === goalId
          ? { ...g, current: newCurrent, history: [{ id: newId(), amount, source, date }, ...g.history] }
          : g,
      );
      let transactions = prev.transactions;
      if (source === 'Main balance') {
        transactions = [
          {
            id: newId(), type: 'expense', title: `Savings: ${goal.name}`, amount, category: 'Other',
            date, method: 'Bank Transfer', note: 'Transfer to savings goal',
          },
          ...transactions,
        ];
      }
      const notes: AppNotification[] = [];
      if (prev.settings.notifyReminders && goal.current < goal.target && newCurrent >= goal.target) {
        notes.push(note('reminder', 'Goal reached!', `You completed "${goal.name}". Great job!`));
      }
      return { ...prev, goals, transactions, notifications: [...notes, ...prev.notifications] };
    });

  // ---- notifications / settings ----
  const markRead = (id: string) =>
    setData((prev) => ({ ...prev, notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)) }));
  const markAllRead = () =>
    setData((prev) => ({ ...prev, notifications: prev.notifications.map((n) => ({ ...n, read: true })) }));
  const clearNotifications = () => setData((prev) => ({ ...prev, notifications: [] }));
  const updateSettings = (p: Partial<Settings>) => setData((prev) => ({ ...prev, settings: { ...prev.settings, ...p } }));
  const resetDemoData = () => setData((prev) => ({ ...seedData(), settings: prev.settings }));

  // ---- recurring payments ----
  const addRecurring: Ctx['addRecurring'] = (r) => setData((p) => ({ ...p, recurring: [...p.recurring, { ...r, id: newId() }] }));
  const updateRecurring: Ctx['updateRecurring'] = (r) =>
    setData((p) => ({ ...p, recurring: p.recurring.map((x) => (x.id === r.id ? r : x)) }));
  const deleteRecurring: Ctx['deleteRecurring'] = (id) => setData((p) => ({ ...p, recurring: p.recurring.filter((x) => x.id !== id) }));
  const payRecurring: Ctx['payRecurring'] = (id) => {
    const r = recurring.find((x) => x.id === id);
    if (!r) return;
    addTransaction({
      type: r.type, title: r.title, amount: r.amount, category: r.category, date: todayStr(),
      method: r.method, note: r.note, recurringId: r.id,
    });
    const base = r.nextDate > todayStr() ? r.nextDate : todayStr();
    const next = r.frequency === 'Weekly' ? addDays(base, 7) : r.frequency === 'Monthly' ? addMonths(base, 1) : addMonths(base, 12);
    setData((p) => ({ ...p, recurring: p.recurring.map((x) => (x.id === id ? { ...x, nextDate: next } : x)) }));
  };

  // ---- debts ----
  const addDebt: Ctx['addDebt'] = (d) =>
    setData((p) => ({ ...p, debts: [...p.debts, { id: newId(), ...d, paid: 0, payments: [] }] }));
  const deleteDebt: Ctx['deleteDebt'] = (id) => setData((p) => ({ ...p, debts: p.debts.filter((x) => x.id !== id) }));
  const addDebtPayment: Ctx['addDebtPayment'] = (id, amount, date) => {
    const d = debts.find((x) => x.id === id);
    if (!d) return;
    setData((p) => ({
      ...p,
      debts: p.debts.map((x) =>
        x.id === id ? { ...x, paid: x.paid + amount, payments: [{ id: newId(), amount, source: x.kind === 'owe' ? 'Payment' : 'Received', date }, ...x.payments] } : x,
      ),
    }));
    addTransaction({
      type: d.kind === 'owe' ? 'expense' : 'income',
      title: d.kind === 'owe' ? `Debt payment: ${d.person}` : `Debt returned: ${d.person}`,
      amount, category: 'Other', date, method: 'Cash', note: d.note,
    });
  };

  // ---- feedback, import, clear ----
  const addFeedback: Ctx['addFeedback'] = (rating, text) =>
    setData((p) => ({ ...p, feedback: [{ id: newId(), rating, text, createdAt: new Date().toISOString() }, ...p.feedback] }));

  const importData: Ctx['importData'] = (json) => {
    try {
      const o = JSON.parse(json);
      if (!o || !Array.isArray(o.transactions) || !Array.isArray(o.budgets) || !Array.isArray(o.goals)) {
        return 'Invalid backup: transactions, budgets and goals arrays are required';
      }
      const ok = o.transactions.every(
        (t: Transaction) => t && typeof t.id === 'string' && typeof t.amount === 'number' && (t.type === 'income' || t.type === 'expense') && typeof t.date === 'string',
      );
      if (!ok) return 'Invalid backup: some transactions are malformed';
      setData((p) => ({
        ...p,
        transactions: o.transactions,
        budgets: o.budgets,
        goals: o.goals,
        recurring: Array.isArray(o.recurring) ? o.recurring : [],
        debts: Array.isArray(o.debts) ? o.debts : [],
        openingBalance: typeof o.openingBalance === 'number' ? o.openingBalance : p.openingBalance,
      }));
      return null;
    } catch {
      return 'This is not valid JSON';
    }
  };

  const clearData: Ctx['clearData'] = (scope) =>
    setData((p) =>
      scope === 'transactions'
        ? { ...p, transactions: [] }
        : { ...p, transactions: [], budgets: [], goals: [], recurring: [], debts: [], notifications: [] },
    );

  const value: Ctx = {
    ready, user, transactions, budgets, goals, notifications, settings,
    colors: isDark ? darkColors : lightColors,
    isDark,
    symbol: CURRENCIES[settings.currency].symbol,
    fmt, toBase, toDisplay,
    balance: openingBalance + income - expense,
    monthIncome: month.income,
    monthExpense: month.expense,
    totalSaved: goals.reduce((s, g) => s + g.current, 0),
    unread: notifications.filter((n) => !n.read).length,
    register, login, logout, updateProfile, changePassword,
    addTransaction, updateTransaction, deleteTransaction,
    addBudget, updateBudget, deleteBudget,
    addGoal, updateGoal, deleteGoal, addSavings,
    markRead, markAllRead, clearNotifications, updateSettings, resetDemoData,
    recurring, debts, feedback,
    addRecurring, updateRecurring, deleteRecurring, payRecurring,
    addDebt, deleteDebt, addDebtPayment, addFeedback, importData, clearData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
