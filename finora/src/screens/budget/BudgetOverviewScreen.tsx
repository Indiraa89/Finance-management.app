import React from 'react';
import { Pressable, View } from 'react-native';
import { LayoutGrid, PiggyBank, Plus } from 'lucide-react-native';
import AppText from '../../components/AppText';
import Button from '../../components/Button';
import Card from '../../components/Card';
import Header from '../../components/Header';
import ProgressBar from '../../components/ProgressBar';
import { EmptyState, SectionTitle } from '../../components/Rows';
import Screen from '../../components/Screen';
import { getCategory } from '../../data/Categories';
import { useApp } from '../../context/AppContext';
import { useNav } from '../../navigation/NavTypes';
import { budgetSpent } from '../../utils/finance';

export function budgetColor(ratio: number, colors: { accent: string; warn: string; danger: string }) {
  return ratio >= 1 ? colors.danger : ratio >= 0.8 ? colors.warn : colors.accent;
}

export default function BudgetOverviewScreen() {
  const nav = useNav();
  const { colors, budgets, transactions, fmt } = useApp();
  const monthly = budgets.filter((b) => b.period === 'Monthly');
  const total = monthly.reduce((s, b) => s + b.limit, 0);
  const spent = monthly.reduce((s, b) => s + budgetSpent(b, transactions), 0);
  const remaining = total - spent;
  const ratio = total > 0 ? spent / total : 0;

  return (
    <Screen
      tab
      header={
        <Header
          title="Budget"
          showBack={false}
          right={
            <Pressable onPress={() => nav.navigate('CreateBudget')} style={{ width: 40, height: 40, borderRadius: 14, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' }}>
              <Plus size={22} color={colors.onAccent} />
            </Pressable>
          }
        />
      }
    >
      <View style={{ backgroundColor: colors.primary, borderRadius: 24, padding: 20 }}>
        <AppText variant="label" color="rgba(255,255,255,0.75)">Monthly budget</AppText>
        <AppText variant="number" color="#fff" style={{ marginVertical: 4 }} numberOfLines={1} adjustsFontSizeToFit>{fmt(total)}</AppText>
        <View style={{ marginVertical: 12 }}>
          <ProgressBar progress={ratio} color={ratio >= 1 ? '#FCA5A5' : '#4ADE80'} height={12} />
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <View>
            <AppText variant="caption" color="rgba(255,255,255,0.7)">Spent</AppText>
            <AppText variant="bodyBold" color="#fff">{fmt(spent)} · {Math.round(ratio * 100)}%</AppText>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <AppText variant="caption" color="rgba(255,255,255,0.7)">{remaining >= 0 ? 'Remaining' : 'Over budget'}</AppText>
            <AppText variant="bodyBold" color="#fff">{fmt(Math.abs(remaining))}</AppText>
          </View>
        </View>
      </View>

      <View style={{ flexDirection: 'row', gap: 12, marginTop: 16 }}>
        <Button title="Categories" variant="outline" icon={<LayoutGrid size={18} color={colors.tint} />} onPress={() => nav.navigate('BudgetCategories')} style={{ flex: 1 }} />
        <Button title="Savings" variant="outline" icon={<PiggyBank size={18} color={colors.tint} />} onPress={() => nav.navigate('SavingsOverview')} style={{ flex: 1 }} />
      </View>

      <SectionTitle title="Your budgets" action="+ New" onAction={() => nav.navigate('CreateBudget')} />
      {budgets.length === 0 ? (
        <EmptyState title="No budgets yet" text="Create a budget to control your spending." />
      ) : (
        budgets.map((b) => {
          const s = budgetSpent(b, transactions);
          const r = b.limit > 0 ? s / b.limit : 0;
          const cat = getCategory(b.category);
          const Icon = cat.icon;
          const col = budgetColor(r, colors);
          return (
            <Card key={b.id} onPress={() => nav.navigate('BudgetDetails', { id: b.id })} style={{ marginBottom: 12 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
                <View style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: cat.color + '22', alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
                  <Icon size={20} color={cat.color} />
                </View>
                <View style={{ flex: 1 }}>
                  <AppText variant="bodyBold">{b.name}</AppText>
                  <AppText variant="caption" muted>{b.period} · {b.category}</AppText>
                </View>
                <AppText variant="label" color={col}>{Math.round(r * 100)}%</AppText>
              </View>
              <ProgressBar progress={r} color={col} />
              <AppText variant="caption" muted style={{ marginTop: 8 }}>{fmt(s)} of {fmt(b.limit)}</AppText>
            </Card>
          );
        })
      )}
    </Screen>
  );
}
