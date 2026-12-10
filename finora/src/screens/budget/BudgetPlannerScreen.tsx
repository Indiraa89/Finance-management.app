import React, { useState } from 'react';
import { View } from 'react-native';
import AppText from '../../components/AppText';
import Card from '../../components/Card';
import Header from '../../components/Header';
import Input from '../../components/Input';
import ProgressBar from '../../components/ProgressBar';
import Screen from '../../components/Screen';
import { SectionTitle } from '../../components/Rows';
import { useApp } from '../../context/AppContext';
import { CURRENCIES } from '../../utils/currencies';
import { todayStr } from '../../utils/date';
import { formatNumber } from '../../utils/format';

const NEEDS = ['Bills', 'Food', 'Transport', 'Health', 'Education'];
const WANTS = ['Shopping', 'Entertainment', 'Other'];

export default function BudgetPlannerScreen() {
  const { settings, symbol, colors, monthIncome, toDisplay, transactions } = useApp();
  const cur = CURRENCIES[settings.currency];
  const money = (n: number) => `${cur.symbol}${formatNumber(n, cur.decimals)}`;
  const [income, setIncome] = useState(String(toDisplay(monthIncome)));
  const inc = Number(income.trim().replace(',', '.'));
  const valid = Number.isFinite(inc) && inc > 0;
  const ym = todayStr().slice(0, 7);
  const spent = (cats: string[]) =>
    transactions.filter((t) => t.type === 'expense' && cats.includes(t.category) && t.date.slice(0, 7) === ym).reduce((s, t) => s + t.amount, 0);
  const rows = [
    { name: 'Needs (50%)', plan: valid ? inc * 0.5 : 0, actual: spent(NEEDS) * cur.rate, hint: NEEDS.join(', ') },
    { name: 'Wants (30%)', plan: valid ? inc * 0.3 : 0, actual: spent(WANTS) * cur.rate, hint: WANTS.join(', ') },
    { name: 'Savings (20%)', plan: valid ? inc * 0.2 : 0, actual: Math.max(0, (monthIncome - spent([...NEEDS, ...WANTS])) * cur.rate), hint: 'Income minus all expenses' },
  ];
  return (
    <Screen header={<Header title="Budget Planner 50/30/20" />}>
      <Input label="Monthly income" prefix={symbol} value={income} onChangeText={setIncome} keyboardType="decimal-pad" error={valid ? null : 'Enter an income above 0'} />
      <AppText variant="caption" muted style={{ marginBottom: 6 }}>Prefilled with this month's income. The 50/30/20 rule is a rough guideline.</AppText>
      <SectionTitle title="Plan vs this month" />
      {rows.map((r, i) => {
        const ratio = r.plan > 0 ? r.actual / r.plan : 0;
        const good = i === 2 ? ratio >= 1 : ratio <= 1;
        return (
          <Card key={r.name} style={{ marginBottom: 12 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
              <AppText variant="bodyBold">{r.name}</AppText>
              <AppText variant="bodyBold">{money(r.plan)}</AppText>
            </View>
            <ProgressBar progress={ratio} color={good ? colors.accent : colors.danger} />
            <AppText variant="caption" muted style={{ marginTop: 6 }}>Actual {money(r.actual)} · {r.hint}</AppText>
          </Card>
        );
      })}
    </Screen>
  );
}
