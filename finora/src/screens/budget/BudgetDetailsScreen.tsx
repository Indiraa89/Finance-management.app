import React from 'react';
import { Alert, View } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { Pencil, Trash2 } from 'lucide-react-native';
import AppText from '../../components/AppText';
import Button from '../../components/Button';
import Card from '../../components/Card';
import Header from '../../components/Header';
import ProgressBar from '../../components/ProgressBar';
import { EmptyState, SectionTitle } from '../../components/Rows';
import Screen from '../../components/Screen';
import TransactionCard from '../../components/TransactionCard';
import { useApp } from '../../context/AppContext';
import { goSuccess, RootStackParamList, useNav } from '../../navigation/NavTypes';
import { budgetSpent, budgetTxs, byDateDesc } from '../../utils/finance';
import { budgetColor } from './BudgetOverviewScreen';

export default function BudgetDetailsScreen() {
  const nav = useNav();
  const { params } = useRoute<RouteProp<RootStackParamList, 'BudgetDetails'>>();
  const { colors, budgets, transactions, fmt, deleteBudget } = useApp();
  const b = budgets.find((x) => x.id === params.id);

  if (!b) {
    return (
      <Screen header={<Header title="Budget" />}>
        <EmptyState title="Budget not found" text="It may have been deleted." />
      </Screen>
    );
  }

  const spent = budgetSpent(b, transactions);
  const remaining = b.limit - spent;
  const ratio = b.limit > 0 ? spent / b.limit : 0;
  const col = budgetColor(ratio, colors);
  const history = budgetTxs(b, transactions).sort(byDateDesc);

  const confirmDelete = () =>
    Alert.alert('Delete budget?', `"${b.name}" will be removed. Your transactions stay untouched.`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete', style: 'destructive',
        onPress: () => {
          deleteBudget(b.id);
          goSuccess(nav, 'Budget deleted', 'The budget was removed.');
        },
      },
    ]);

  return (
    <Screen
      header={<Header title="Budget Details" />}
      footer={
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <Button title="Edit" variant="primary" icon={<Pencil size={18} color={colors.onPrimary} />} onPress={() => nav.navigate('CreateBudget', { id: b.id })} style={{ flex: 1 }} />
          <Button title="Delete" variant="danger" icon={<Trash2 size={18} color={colors.danger} />} onPress={confirmDelete} style={{ flex: 1 }} />
        </View>
      }
    >
      <Card>
        <AppText variant="h3">{b.name}</AppText>
        <AppText variant="caption" muted>{b.period} · {b.category}</AppText>
        <AppText variant="number" style={{ marginTop: 12 }} numberOfLines={1} adjustsFontSizeToFit>{fmt(spent)}</AppText>
        <AppText variant="caption" muted style={{ marginBottom: 12 }}>spent of {fmt(b.limit)}</AppText>
        <ProgressBar progress={ratio} color={col} height={12} />
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 }}>
          <AppText variant="label" color={col}>{Math.round(ratio * 100)}% used</AppText>
          <AppText variant="label" color={remaining >= 0 ? colors.accent : colors.danger}>
            {remaining >= 0 ? `${fmt(remaining)} left` : `${fmt(-remaining)} over`}
          </AppText>
        </View>
      </Card>
      <SectionTitle title="Spending history" />
      {history.length === 0 ? (
        <EmptyState title="No spending yet" text="Expenses in this category will appear here." />
      ) : (
        history.map((t) => <TransactionCard key={t.id} tx={t} onPress={() => nav.navigate('TransactionDetails', { id: t.id })} />)
      )}
    </Screen>
  );
}
