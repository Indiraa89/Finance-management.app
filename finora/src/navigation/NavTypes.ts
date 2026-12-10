import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { TxType } from '../types/AppTypes';

export type RootStackParamList = {
  Splash: undefined;
  Welcome: undefined;
  Onboarding1: undefined;
  Onboarding2: undefined;
  Onboarding3: undefined;
  Register: undefined;
  Login: undefined;
  ForgotPassword: undefined;
  VerifyCode: { email: string };
  ResetPassword: { email: string };
  Main: undefined;
  TransactionDetails: { id: string };
  AddTransaction: { id?: string; type?: TxType } | undefined;
  CreateBudget: { id?: string; category?: string } | undefined;
  BudgetDetails: { id: string };
  BudgetCategories: undefined;
  SavingsOverview: undefined;
  CreateGoal: { id?: string } | undefined;
  GoalDetails: { id: string };
  AddSavings: { goalId: string };
  EditProfile: undefined;
  Notifications: undefined;
  Security: undefined;
  AppSettings: undefined;
  Help: undefined;
  Success: { title: string; message: string; toLogin?: boolean };
  // ---- reports & analytics ----
  ReportsHub: undefined;
  MonthlyReport: undefined;
  WeeklyReport: undefined;
  YearlyReport: undefined;
  CategoryReport: undefined;
  CategoryDetails: { category: string };
  IncomeReport: undefined;
  ExpenseReport: undefined;
  TopExpenses: undefined;
  CompareMonths: undefined;
  SpendingCalendar: undefined;
  DayDetails: { date: string };
  CashFlow: undefined;
  Forecast: undefined;
  FinancialHealth: undefined;
  Insights: undefined;
  // ---- payment methods ----
  PaymentMethods: undefined;
  MethodDetails: { method: string };
  MethodComparison: undefined;
  // ---- recurring ----
  RecurringList: undefined;
  AddRecurring: undefined;
  RecurringDetails: { id: string };
  EditRecurring: { id: string };
  UpcomingBills: undefined;
  SubscriptionsSummary: undefined;
  RecurringHistory: undefined;
  // ---- debts ----
  DebtsList: undefined;
  AddDebt: undefined;
  DebtDetails: { id: string };
  AddDebtPayment: { id: string };
  NetWorth: undefined;
  // ---- tools ----
  ToolsHub: undefined;
  CurrencyConverter: undefined;
  SavingsCalculator: undefined;
  LoanCalculator: undefined;
  BudgetPlanner: undefined;
  SplitBill: undefined;
  CompoundInterest: undefined;
  // ---- search ----
  AdvancedSearch: undefined;
  SearchResults: { query: string; type: string; category: string; method: string; min: string; max: string; from: string; to: string };
  // ---- data ----
  DataHub: undefined;
  ExportData: undefined;
  ImportData: undefined;
  ClearData: undefined;
  StorageInfo: undefined;
  // ---- goals extras ----
  AllContributions: undefined;
  CompletedGoals: undefined;
  Achievements: undefined;
  // ---- settings ----
  CurrencySettings: undefined;
  LanguageSettings: undefined;
  ThemeSettings: undefined;
  About: undefined;
  Feedback: undefined;
};

export type TabParamList = {
  Home: undefined;
  Statistics: undefined;
  Transactions: undefined;
  Budget: undefined;
  Profile: undefined;
};

export type Nav = NativeStackNavigationProp<RootStackParamList>;
export const useNav = () => useNavigation<Nav>();

export const goMain = (nav: Nav) => nav.reset({ index: 0, routes: [{ name: 'Main' }] });
export const goSuccess = (nav: Nav, title: string, message: string) =>
  nav.reset({ index: 1, routes: [{ name: 'Main' }, { name: 'Success', params: { title, message } }] });
