import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import BottomNavigation from '../components/BottomNavigation';
import { RootStackParamList, TabParamList } from './NavTypes';

import SplashScreen from '../screens/launch/SplashScreen';
import WelcomeScreen from '../screens/launch/WelcomeScreen';
import Onboarding1 from '../screens/launch/Onboarding1Screen';
import Onboarding2 from '../screens/launch/Onboarding2Screen';
import Onboarding3 from '../screens/launch/Onboarding3Screen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import ForgotPasswordScreen from '../screens/auth/ForgotPasswordScreen';
import VerifyCodeScreen from '../screens/auth/VerifyCodeScreen';
import ResetPasswordScreen from '../screens/auth/ResetPasswordScreen';
import DashboardScreen from '../screens/home/DashboardScreen';
import StatisticsScreen from '../screens/statistics/StatisticsScreen';
import TransactionsScreen from '../screens/transactions/TransactionsScreen';
import TransactionDetailsScreen from '../screens/transactions/TransactionDetailsScreen';
import AddTransactionScreen from '../screens/transactions/AddTransactionScreen';
import SuccessScreen from '../screens/launch/SuccessScreen';
import BudgetOverviewScreen from '../screens/budget/BudgetOverviewScreen';
import CreateBudgetScreen from '../screens/budget/CreateBudgetScreen';
import BudgetDetailsScreen from '../screens/budget/BudgetDetailsScreen';
import BudgetCategoriesScreen from '../screens/budget/BudgetCategoriesScreen';
import SavingsOverviewScreen from '../screens/savings/SavingsOverviewScreen';
import CreateGoalScreen from '../screens/savings/CreateGoalScreen';
import GoalDetailsScreen from '../screens/savings/GoalDetailsScreen';
import AddSavingsScreen from '../screens/savings/AddSavingsScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import EditProfileScreen from '../screens/profile/EditProfileScreen';
import NotificationsScreen from '../screens/home/NotificationsScreen';
import SecurityScreen from '../screens/profile/SecurityScreen';
import AppSettingsScreen from '../screens/profile/AppSettingsScreen';
import HelpScreen from '../screens/profile/HelpScreen';
import ReportsHubScreen from '../screens/statistics/ReportsHubScreen';
import MonthlyReportScreen from '../screens/statistics/MonthlyReportScreen';
import WeeklyReportScreen from '../screens/statistics/WeeklyReportScreen';
import YearlyReportScreen from '../screens/statistics/YearlyReportScreen';
import CategoryReportScreen from '../screens/statistics/CategoryReportScreen';
import CategoryDetailsScreen from '../screens/transactions/CategoryDetailsScreen';
import IncomeReportScreen from '../screens/statistics/IncomeReportScreen';
import ExpenseReportScreen from '../screens/statistics/ExpenseReportScreen';
import TopExpensesScreen from '../screens/statistics/TopExpensesScreen';
import CompareMonthsScreen from '../screens/statistics/CompareMonthsScreen';
import SpendingCalendarScreen from '../screens/transactions/SpendingCalendarScreen';
import DayDetailsScreen from '../screens/transactions/DayDetailsScreen';
import CashFlowScreen from '../screens/statistics/CashFlowScreen';
import ForecastScreen from '../screens/statistics/ForecastScreen';
import FinancialHealthScreen from '../screens/statistics/FinancialHealthScreen';
import InsightsScreen from '../screens/statistics/InsightsScreen';
import PaymentMethodsScreen from '../screens/profile/PaymentMethodsScreen';
import MethodDetailsScreen from '../screens/budget/MethodDetailsScreen';
import MethodComparisonScreen from '../screens/budget/MethodComparisonScreen';
import RecurringListScreen from '../screens/recurring/RecurringListScreen';
import AddRecurringScreen from '../screens/recurring/AddRecurringScreen';
import RecurringDetailsScreen from '../screens/recurring/RecurringDetailsScreen';
import EditRecurringScreen from '../screens/recurring/EditRecurringScreen';
import UpcomingBillsScreen from '../screens/recurring/UpcomingBillsScreen';
import SubscriptionsSummaryScreen from '../screens/recurring/SubscriptionsSummaryScreen';
import RecurringHistoryScreen from '../screens/recurring/RecurringHistoryScreen';
import DebtsListScreen from '../screens/debts/DebtsListScreen';
import AddDebtScreen from '../screens/debts/AddDebtScreen';
import DebtDetailsScreen from '../screens/debts/DebtDetailsScreen';
import AddDebtPaymentScreen from '../screens/debts/AddDebtPaymentScreen';
import NetWorthScreen from '../screens/statistics/NetWorthScreen';
import ToolsHubScreen from '../screens/tools/ToolsHubScreen';
import CurrencyConverterScreen from '../screens/tools/CurrencyConverterScreen';
import SavingsCalculatorScreen from '../screens/savings/SavingsCalculatorScreen';
import LoanCalculatorScreen from '../screens/debts/LoanCalculatorScreen';
import BudgetPlannerScreen from '../screens/budget/BudgetPlannerScreen';
import SplitBillScreen from '../screens/transactions/SplitBillScreen';
import CompoundInterestScreen from '../screens/savings/CompoundInterestScreen';
import AdvancedSearchScreen from '../screens/transactions/AdvancedSearchScreen';
import SearchResultsScreen from '../screens/transactions/SearchResultsScreen';
import DataHubScreen from '../screens/profile/DataHubScreen';
import ExportDataScreen from '../screens/profile/ExportDataScreen';
import ImportDataScreen from '../screens/profile/ImportDataScreen';
import ClearDataScreen from '../screens/profile/ClearDataScreen';
import StorageInfoScreen from '../screens/profile/StorageInfoScreen';
import AllContributionsScreen from '../screens/savings/AllContributionsScreen';
import CompletedGoalsScreen from '../screens/savings/CompletedGoalsScreen';
import AchievementsScreen from '../screens/savings/AchievementsScreen';
import CurrencySettingsScreen from '../screens/profile/CurrencySettingsScreen';
import LanguageSettingsScreen from '../screens/profile/LanguageSettingsScreen';
import ThemeSettingsScreen from '../screens/profile/ThemeSettingsScreen';
import AboutScreen from '../screens/profile/AboutScreen';
import FeedbackScreen from '../screens/profile/FeedbackScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

function MainTabs() {
  return (
    <Tab.Navigator tabBar={(props) => <BottomNavigation {...props} />} screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Home" component={DashboardScreen} />
      <Tab.Screen name="Statistics" component={StatisticsScreen} />
      <Tab.Screen name="Transactions" component={TransactionsScreen} />
      <Tab.Screen name="Budget" component={BudgetOverviewScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function RootNavigator() {
  return (
    <Stack.Navigator initialRouteName="Splash" screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      {/* A. Onboarding & authentication (screens 1-10) */}
      <Stack.Screen name="Splash" component={SplashScreen} options={{ animation: 'fade' }} />
      <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ animation: 'fade' }} />
      <Stack.Screen name="Onboarding1" component={Onboarding1} />
      <Stack.Screen name="Onboarding2" component={Onboarding2} />
      <Stack.Screen name="Onboarding3" component={Onboarding3} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
      <Stack.Screen name="VerifyCode" component={VerifyCodeScreen} />
      <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
      {/* B. Dashboard (11-15): Main = tabs Home/Statistics/Transactions/Budget/Profile */}
      <Stack.Screen name="Main" component={MainTabs} options={{ animation: 'fade' }} />
      <Stack.Screen name="TransactionDetails" component={TransactionDetailsScreen} />
      <Stack.Screen name="AddTransaction" component={AddTransactionScreen} options={{ animation: 'slide_from_bottom' }} />
      {/* C. Budget (16-19) */}
      <Stack.Screen name="CreateBudget" component={CreateBudgetScreen} />
      <Stack.Screen name="BudgetDetails" component={BudgetDetailsScreen} />
      <Stack.Screen name="BudgetCategories" component={BudgetCategoriesScreen} />
      {/* D. Savings (20-23) */}
      <Stack.Screen name="SavingsOverview" component={SavingsOverviewScreen} />
      <Stack.Screen name="CreateGoal" component={CreateGoalScreen} />
      <Stack.Screen name="GoalDetails" component={GoalDetailsScreen} />
      <Stack.Screen name="AddSavings" component={AddSavingsScreen} />
      {/* E. Profile & settings (24-29) */}
      <Stack.Screen name="EditProfile" component={EditProfileScreen} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} />
      <Stack.Screen name="Security" component={SecurityScreen} />
      <Stack.Screen name="AppSettings" component={AppSettingsScreen} />
      <Stack.Screen name="Help" component={HelpScreen} />
      {/* 31-83. Reports, methods, recurring, debts, tools, search, data, goals extras, settings */}
      <Stack.Screen name="ReportsHub" component={ReportsHubScreen} />
      <Stack.Screen name="MonthlyReport" component={MonthlyReportScreen} />
      <Stack.Screen name="WeeklyReport" component={WeeklyReportScreen} />
      <Stack.Screen name="YearlyReport" component={YearlyReportScreen} />
      <Stack.Screen name="CategoryReport" component={CategoryReportScreen} />
      <Stack.Screen name="CategoryDetails" component={CategoryDetailsScreen} />
      <Stack.Screen name="IncomeReport" component={IncomeReportScreen} />
      <Stack.Screen name="ExpenseReport" component={ExpenseReportScreen} />
      <Stack.Screen name="TopExpenses" component={TopExpensesScreen} />
      <Stack.Screen name="CompareMonths" component={CompareMonthsScreen} />
      <Stack.Screen name="SpendingCalendar" component={SpendingCalendarScreen} />
      <Stack.Screen name="DayDetails" component={DayDetailsScreen} />
      <Stack.Screen name="CashFlow" component={CashFlowScreen} />
      <Stack.Screen name="Forecast" component={ForecastScreen} />
      <Stack.Screen name="FinancialHealth" component={FinancialHealthScreen} />
      <Stack.Screen name="Insights" component={InsightsScreen} />
      <Stack.Screen name="PaymentMethods" component={PaymentMethodsScreen} />
      <Stack.Screen name="MethodDetails" component={MethodDetailsScreen} />
      <Stack.Screen name="MethodComparison" component={MethodComparisonScreen} />
      <Stack.Screen name="RecurringList" component={RecurringListScreen} />
      <Stack.Screen name="AddRecurring" component={AddRecurringScreen} />
      <Stack.Screen name="RecurringDetails" component={RecurringDetailsScreen} />
      <Stack.Screen name="EditRecurring" component={EditRecurringScreen} />
      <Stack.Screen name="UpcomingBills" component={UpcomingBillsScreen} />
      <Stack.Screen name="SubscriptionsSummary" component={SubscriptionsSummaryScreen} />
      <Stack.Screen name="RecurringHistory" component={RecurringHistoryScreen} />
      <Stack.Screen name="DebtsList" component={DebtsListScreen} />
      <Stack.Screen name="AddDebt" component={AddDebtScreen} />
      <Stack.Screen name="DebtDetails" component={DebtDetailsScreen} />
      <Stack.Screen name="AddDebtPayment" component={AddDebtPaymentScreen} />
      <Stack.Screen name="NetWorth" component={NetWorthScreen} />
      <Stack.Screen name="ToolsHub" component={ToolsHubScreen} />
      <Stack.Screen name="CurrencyConverter" component={CurrencyConverterScreen} />
      <Stack.Screen name="SavingsCalculator" component={SavingsCalculatorScreen} />
      <Stack.Screen name="LoanCalculator" component={LoanCalculatorScreen} />
      <Stack.Screen name="BudgetPlanner" component={BudgetPlannerScreen} />
      <Stack.Screen name="SplitBill" component={SplitBillScreen} />
      <Stack.Screen name="CompoundInterest" component={CompoundInterestScreen} />
      <Stack.Screen name="AdvancedSearch" component={AdvancedSearchScreen} />
      <Stack.Screen name="SearchResults" component={SearchResultsScreen} />
      <Stack.Screen name="DataHub" component={DataHubScreen} />
      <Stack.Screen name="ExportData" component={ExportDataScreen} />
      <Stack.Screen name="ImportData" component={ImportDataScreen} />
      <Stack.Screen name="ClearData" component={ClearDataScreen} />
      <Stack.Screen name="StorageInfo" component={StorageInfoScreen} />
      <Stack.Screen name="AllContributions" component={AllContributionsScreen} />
      <Stack.Screen name="CompletedGoals" component={CompletedGoalsScreen} />
      <Stack.Screen name="Achievements" component={AchievementsScreen} />
      <Stack.Screen name="CurrencySettings" component={CurrencySettingsScreen} />
      <Stack.Screen name="LanguageSettings" component={LanguageSettingsScreen} />
      <Stack.Screen name="ThemeSettings" component={ThemeSettingsScreen} />
      <Stack.Screen name="About" component={AboutScreen} />
      <Stack.Screen name="Feedback" component={FeedbackScreen} />
      {/* 30. Success */}
      <Stack.Screen name="Success" component={SuccessScreen} options={{ animation: 'fade', gestureEnabled: false }} />
    </Stack.Navigator>
  );
}
