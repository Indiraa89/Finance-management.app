import React from 'react';
import { View } from 'react-native';
import { Award } from 'lucide-react-native';
import AppText from '../../components/AppText';
import Card from '../../components/Card';
import Header from '../../components/Header';
import ProgressBar from '../../components/ProgressBar';
import Screen from '../../components/Screen';
import { useApp } from '../../context/AppContext';
import { budgetSpent } from '../../utils/finance';

export default function AchievementsScreen() {
  const { colors, transactions, budgets, goals, recurring, debts, totalSaved, fmt } = useApp();
  const monthly = budgets.filter((b) => b.period === 'Monthly');
  const items = [
    { title: 'First step', text: 'Record your first transaction', done: transactions.length >= 1 },
    { title: 'Tracker', text: 'Record 10 transactions', done: transactions.length >= 10 },
    { title: 'Planner', text: 'Create 3 budgets', done: budgets.length >= 3 },
    { title: 'Disciplined', text: 'Keep every monthly budget within its limit', done: monthly.length > 0 && monthly.every((b) => budgetSpent(b, transactions) <= b.limit) },
    { title: 'Saver', text: `Save ${fmt(1000)} across your goals`, done: totalSaved >= 1000 },
    { title: 'Goal getter', text: 'Reach 50% on any savings goal', done: goals.some((g) => g.current >= g.target / 2) },
    { title: 'Finisher', text: 'Complete a savings goal', done: goals.some((g) => g.current >= g.target) },
    { title: 'Organised', text: 'Add 3 recurring payments', done: recurring.length >= 3 },
    { title: 'Debt-free', text: 'Have no unpaid debts you owe', done: debts.length > 0 && debts.filter((d) => d.kind === 'owe').every((d) => d.paid >= d.total) },
  ];
  const got = items.filter((i) => i.done).length;
  return (
    <Screen header={<Header title="Achievements" />}>
      <Card style={{ marginBottom: 16 }}>
        <AppText variant="h3">{got} of {items.length} unlocked</AppText>
        <View style={{ marginTop: 10 }}><ProgressBar progress={got / items.length} /></View>
      </Card>
      {items.map((i) => (
        <Card key={i.title} style={{ marginBottom: 10, flexDirection: 'row', alignItems: 'center', opacity: i.done ? 1 : 0.6 }}>
          <View style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: i.done ? colors.accent + '33' : colors.track, alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
            <Award size={22} color={i.done ? colors.accent : colors.sub} />
          </View>
          <View style={{ flex: 1 }}>
            <AppText variant="bodyBold">{i.title}</AppText>
            <AppText variant="caption" muted>{i.text}</AppText>
          </View>
          <AppText variant="label" color={i.done ? colors.accent : colors.sub}>{i.done ? 'Unlocked' : 'Locked'}</AppText>
        </Card>
      ))}
    </Screen>
  );
}
