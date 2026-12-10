import React from 'react';
import { View } from 'react-native';
import { Lightbulb } from 'lucide-react-native';
import AppText from '../../components/AppText';
import Card from '../../components/Card';
import Header from '../../components/Header';
import Screen from '../../components/Screen';
import { useApp } from '../../context/AppContext';
import { addDays, todayStr } from '../../utils/date';
import { budgetSpent } from '../../utils/finance';
import { sumByCategory, totals, txsBetween, weekBounds } from '../../utils/reports';

export default function InsightsScreen() {
  const { colors, transactions, budgets, recurring, fmt, monthIncome, monthExpense } = useApp();
  const items: { title: string; text: string }[] = [];
  const ym = todayStr().slice(0, 7);
  const monthTx = transactions.filter((t) => t.date.slice(0, 7) === ym);
  const cats = sumByCategory(monthTx, 'expense');
  if (cats.length > 0 && monthExpense > 0) {
    items.push({ title: 'Biggest spending category', text: `${cats[0].name} takes ${Math.round((cats[0].value / monthExpense) * 100)}% of this month's expenses (${fmt(cats[0].value)}).` });
  }
  const w0 = totals(txsBetween(transactions, weekBounds(0).start, weekBounds(0).end)).expense;
  const w1 = totals(txsBetween(transactions, weekBounds(1).start, weekBounds(1).end)).expense;
  if (w1 > 0) {
    const ch = Math.round(((w0 - w1) / w1) * 100);
    items.push({ title: 'Week over week', text: `You spent ${fmt(w0)} in the last 7 days, ${ch >= 0 ? `${ch}% more` : `${-ch}% less`} than the 7 days before.` });
  }
  if (monthIncome > 0) {
    const r = Math.round(((monthIncome - monthExpense) / monthIncome) * 100);
    items.push({ title: 'Savings rate', text: r >= 20 ? `You keep ${r}% of your income this month. Great job!` : `You keep ${r}% of your income this month. A common target is 20%.` });
  }
  budgets.filter((b) => b.period === 'Monthly').forEach((b) => {
    const r = budgetSpent(b, transactions) / b.limit;
    if (r >= 1) items.push({ title: `${b.name} is over budget`, text: `You passed the ${fmt(b.limit)} limit.` });
    else if (r >= 0.8) items.push({ title: `${b.name} is almost used`, text: `${Math.round(r * 100)}% of the ${fmt(b.limit)} limit is spent.` });
  });
  const soon = recurring.filter((r) => r.type === 'expense' && r.nextDate <= addDays(todayStr(), 7));
  if (soon.length > 0) {
    items.push({ title: 'Bills due this week', text: `${soon.length} recurring payment(s) due within 7 days, ${fmt(soon.reduce((s, r) => s + r.amount, 0))} in total.` });
  }
  const biggest = monthTx.filter((t) => t.type === 'expense').sort((a, b) => b.amount - a.amount)[0];
  if (biggest) items.push({ title: 'Largest purchase', text: `${biggest.title} (${fmt(biggest.amount)}) is your biggest expense this month.` });
  return (
    <Screen header={<Header title="Insights" />}>
      {items.length === 0 ? (
        <AppText variant="body" muted center>Add a few transactions and insights will appear here.</AppText>
      ) : (
        items.map((it) => (
          <Card key={it.title} style={{ marginBottom: 12, flexDirection: 'row' }}>
            <View style={{ width: 40, height: 40, borderRadius: 13, backgroundColor: colors.tintBg, alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
              <Lightbulb size={20} color={colors.tint} />
            </View>
            <View style={{ flex: 1 }}>
              <AppText variant="bodyBold">{it.title}</AppText>
              <AppText variant="caption" muted style={{ marginTop: 2, lineHeight: 18 }}>{it.text}</AppText>
            </View>
          </Card>
        ))
      )}
    </Screen>
  );
}
