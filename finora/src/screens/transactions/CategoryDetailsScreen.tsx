import React from 'react';
import { View } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import AppText from '../../components/AppText';
import Button from '../../components/Button';
import Card from '../../components/Card';
import Header from '../../components/Header';
import ProgressBar from '../../components/ProgressBar';
import Screen from '../../components/Screen';
import { SectionTitle } from '../../components/Rows';
import { KV, TxList } from '../../components/ReportKit';
import { getCategory } from '../../data/Categories';
import { useApp } from '../../context/AppContext';
import { RootStackParamList, useNav } from '../../navigation/NavTypes';
import { budgetColor } from '../budget/BudgetOverviewScreen';
import { budgetSpent } from '../../utils/finance';
import { totals } from '../../utils/reports';

export default function CategoryDetailsScreen() {
  const nav = useNav();
  const { params } = useRoute<RouteProp<RootStackParamList, 'CategoryDetails'>>();
  const { colors, transactions, budgets, fmt } = useApp();
  const cat = getCategory(params.category);
  const Icon = cat.icon;
  const txs = transactions.filter((t) => t.category === params.category);
  const t = totals(txs);
  const allExpense = totals(transactions).expense;
  const budget = budgets.find((b) => b.category === params.category && b.period === 'Monthly');
  const spent = budget ? budgetSpent(budget, transactions) : 0;
  const ratio = budget && budget.limit > 0 ? spent / budget.limit : 0;
  return (
    <Screen header={<Header title={params.category} />}>
      <Card style={{ alignItems: 'center' }}>
        <View style={{ width: 62, height: 62, borderRadius: 20, backgroundColor: cat.color + '22', alignItems: 'center', justifyContent: 'center' }}>
          <Icon size={30} color={cat.color} />
        </View>
        <AppText variant="number" style={{ marginTop: 10 }} adjustsFontSizeToFit numberOfLines={1}>{fmt(t.expense)}</AppText>
        <AppText variant="caption" muted>total spent (all time)</AppText>
      </Card>
      <Card style={{ marginTop: 16, paddingVertical: 4 }}>
        <KV label="Transactions" value={String(txs.length)} />
        <KV label="Income in this category" value={fmt(t.income)} color={colors.accent} />
        <KV label="Share of all expenses" value={allExpense > 0 ? `${((t.expense / allExpense) * 100).toFixed(1)}%` : '0%'} />
      </Card>
      <SectionTitle title="Monthly budget" />
      {budget ? (
        <Card onPress={() => nav.navigate('BudgetDetails', { id: budget.id })}>
          <ProgressBar progress={ratio} color={budgetColor(ratio, colors)} />
          <AppText variant="caption" muted style={{ marginTop: 8 }}>{fmt(spent)} of {fmt(budget.limit)} this month</AppText>
        </Card>
      ) : (
        <Button title="Create a budget for this category" variant="outline" onPress={() => nav.navigate('CreateBudget', { category: params.category })} />
      )}
      <SectionTitle title="Transactions" />
      <TxList txs={txs} limit={20} />
    </Screen>
  );
}
