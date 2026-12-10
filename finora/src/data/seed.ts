import { AppNotification, Data, Debt, Recurring, Settings, Transaction } from '../types/AppTypes';
import { addDays, todayStr } from '../utils/date';

export const DEFAULT_SETTINGS: Settings = {
  theme: 'light',
  currency: 'USD',
  language: 'English',
  notifySpending: true,
  notifyBudget: true,
  notifyReminders: true,
  biometrics: false,
};

/**
 * Opening balance is chosen so that the starting total balance is exactly $5,250:
 * 3,000 (opening) + 3,500 (salary) - 1,250 (expenses) = 5,250.
 */
export const OPENING_BALANCE = 3000;

export function seedData(): Data {
  const today = todayStr();
  const monthStart = `${today.slice(0, 8)}01`;
  const day = (ago: number) => {
    const s = addDays(today, -ago);
    return s < monthStart ? monthStart : s; // keep seed data inside the current month
  };
  const mk = (
    id: string, type: Transaction['type'], title: string, amount: number,
    category: string, ago: number, method: string, note: string,
  ): Transaction => ({ id, type, title, amount, category, date: day(ago), method, note });

  const transactions: Transaction[] = [
    mk('t7', 'expense', 'Netflix & Spotify', 45, 'Bills', 1, 'Card', 'Monthly subscriptions'),
    mk('t6', 'expense', 'Bus & metro pass', 120, 'Transport', 2, 'Card', 'Monthly transport pass'),
    mk('t5', 'expense', 'Restaurant dinner', 95, 'Food', 3, 'Card', 'Dinner with friends'),
    mk('t4', 'expense', 'Groceries', 220, 'Food', 4, 'Card', 'Weekly supermarket run'),
    mk('t3', 'expense', 'Shopping', 310, 'Shopping', 8, 'Card', 'New sneakers and a jacket'),
    mk('t2', 'expense', 'Online course', 460, 'Education', 12, 'Bank Transfer', 'UI/UX design course'),
    mk('t1', 'income', 'Salary', 3500, 'Salary', 16, 'Bank Transfer', 'Monthly salary'),
  ];

  const notifications: AppNotification[] = [
    {
      id: 'n1', kind: 'budget', title: 'Education budget at 92%',
      body: 'You have used 92% of your monthly Education budget.',
      createdAt: new Date(Date.now() - 3 * 3600 * 1000).toISOString(), read: false,
    },
    {
      id: 'n2', kind: 'reminder', title: 'Review your monthly budget',
      body: 'Take a minute to check your limits and savings goals.',
      createdAt: new Date(Date.now() - 26 * 3600 * 1000).toISOString(), read: false,
    },
    {
      id: 'n3', kind: 'spending', title: 'Welcome to Finora',
      body: 'Add your first transaction to see live statistics.',
      createdAt: new Date(Date.now() - 50 * 3600 * 1000).toISOString(), read: true,
    },
  ];

  const recurring: Recurring[] = [
    { id: 'r1', title: 'Netflix & Spotify', amount: 45, type: 'expense', category: 'Bills', method: 'Card', frequency: 'Monthly', nextDate: addDays(today, 11), note: 'Streaming subscriptions' },
    { id: 'r2', title: 'Gym membership', amount: 30, type: 'expense', category: 'Health', method: 'Card', frequency: 'Monthly', nextDate: addDays(today, 5), note: 'City Fitness' },
    { id: 'r3', title: 'Internet', amount: 25, type: 'expense', category: 'Bills', method: 'Bank Transfer', frequency: 'Monthly', nextDate: addDays(today, 3), note: 'Home internet' },
    { id: 'r4', title: 'Salary', amount: 3500, type: 'income', category: 'Salary', method: 'Bank Transfer', frequency: 'Monthly', nextDate: addDays(today, 14), note: 'Monthly salary' },
  ];
  const debts: Debt[] = [
    { id: 'd1', person: 'Dana', kind: 'owed', total: 150, paid: 50, dueDate: addDays(today, 20), note: 'Concert tickets', payments: [{ id: 'dp1', amount: 50, source: 'Cash', date: addDays(today, -7) }] },
    { id: 'd2', person: 'Credit card', kind: 'owe', total: 400, paid: 100, dueDate: addDays(today, 45), note: 'Installment plan', payments: [{ id: 'dp2', amount: 100, source: 'Bank Transfer', date: addDays(today, -14) }] },
  ];

  return {
    transactions,
    budgets: [
      { id: 'b1', name: 'Food & Dining', limit: 500, period: 'Monthly', category: 'Food' },
      { id: 'b2', name: 'Transport', limit: 200, period: 'Monthly', category: 'Transport' },
      { id: 'b3', name: 'Shopping', limit: 400, period: 'Monthly', category: 'Shopping' },
      { id: 'b4', name: 'Entertainment', limit: 150, period: 'Monthly', category: 'Entertainment' },
      { id: 'b5', name: 'Bills & Subscriptions', limit: 100, period: 'Monthly', category: 'Bills' },
      { id: 'b6', name: 'Education', limit: 500, period: 'Monthly', category: 'Education' },
    ],
    goals: [
      {
        id: 'g1', name: 'Emergency Fund', target: 10000, current: 2400, deadline: addDays(today, 300),
        history: [
          { id: 'c2', amount: 900, source: 'Main balance', date: addDays(today, -20) },
          { id: 'c1', amount: 1500, source: 'Salary', date: addDays(today, -60) },
        ],
      },
      {
        id: 'g2', name: 'New Laptop', target: 1500, current: 600, deadline: addDays(today, 120),
        history: [{ id: 'c3', amount: 600, source: 'Cash', date: addDays(today, -30) }],
      },
    ],
    notifications,
    settings: DEFAULT_SETTINGS,
    openingBalance: OPENING_BALANCE,
    recurring,
    debts,
    feedback: [],
  };
}
