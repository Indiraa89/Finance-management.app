import React from 'react';
import { Pressable, View } from 'react-native';
import AppText from '../../components/AppText';
import Header from '../../components/Header';
import Screen from '../../components/Screen';
import { EXPENSE_CATEGORIES } from '../../data/Categories';
import { useApp } from '../../context/AppContext';
import { useNav } from '../../navigation/NavTypes';

export default function BudgetCategoriesScreen() {
  const nav = useNav();
  const { colors, transactions, budgets, fmt } = useApp();
  const spentThisMonth = (cat: string) => {
    const d = new Date();
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    return transactions.filter((t) => t.type === 'expense' && t.category === cat && t.date.slice(0, 7) === key).reduce((s, t) => s + t.amount, 0);
  };

  return (
    <Screen header={<Header title="Budget Categories" />}>
      <AppText variant="body" muted style={{ marginBottom: 16 }}>Tap a category to open its budget or create a new one.</AppText>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
        {EXPENSE_CATEGORIES.map((c) => {
          const Icon = c.icon;
          const budget = budgets.find((b) => b.category === c.name && b.period === 'Monthly');
          return (
            <Pressable
              key={c.name}
              onPress={() => (budget ? nav.navigate('BudgetDetails', { id: budget.id }) : nav.navigate('CreateBudget', { category: c.name }))}
              style={({ pressed }) => ({
                width: '48%', backgroundColor: colors.card, borderRadius: 20, padding: 16, marginBottom: 14,
                borderWidth: 1, borderColor: colors.border, opacity: pressed ? 0.85 : 1,
              })}
            >
              <View style={{ width: 46, height: 46, borderRadius: 15, backgroundColor: c.color + '22', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
                <Icon size={23} color={c.color} />
              </View>
              <AppText variant="bodyBold">{c.name}</AppText>
              <AppText variant="caption" muted style={{ marginTop: 2 }}>Spent: {fmt(spentThisMonth(c.name))}</AppText>
              <AppText variant="caption" color={budget ? colors.tint : colors.sub} style={{ marginTop: 2, fontWeight: '600' }}>
                {budget ? `Limit: ${fmt(budget.limit)}` : '+ Set budget'}
              </AppText>
            </Pressable>
          );
        })}
      </View>
    </Screen>
  );
}
