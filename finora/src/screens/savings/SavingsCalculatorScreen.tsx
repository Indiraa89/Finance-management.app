import React, { useState } from 'react';
import AppText from '../../components/AppText';
import Card from '../../components/Card';
import Header from '../../components/Header';
import Input from '../../components/Input';
import Screen from '../../components/Screen';
import { KV } from '../../components/ReportKit';
import { useApp } from '../../context/AppContext';
import { CURRENCIES } from '../../utils/currencies';
import { addMonths, prettyDate, todayStr } from '../../utils/date';
import { formatNumber } from '../../utils/format';

const num = (s: string) => {
  const n = Number(s.trim().replace(',', '.'));
  return Number.isFinite(n) ? n : NaN;
};

export default function SavingsCalculatorScreen() {
  const { settings, symbol } = useApp();
  const cur = CURRENCIES[settings.currency];
  const money = (n: number) => `${cur.symbol}${formatNumber(n, cur.decimals)}`;
  const [goal, setGoal] = useState('10000');
  const [start, setStart] = useState('0');
  const [monthly, setMonthly] = useState('300');
  const [rate, setRate] = useState('4');
  const g = num(goal), s = num(start), m = num(monthly), r = num(rate);
  const valid = g > 0 && s >= 0 && m >= 0 && r >= 0;
  let months = 0;
  let bal = s;
  if (valid) {
    while (bal < g && months < 1200 && (m > 0 || r > 0)) {
      bal = bal * (1 + r / 1200) + m;
      months += 1;
    }
  }
  const reached = valid && bal >= g;
  const deposits = s + m * months;
  return (
    <Screen header={<Header title="Savings Calculator" />}>
      <Input label="Savings goal" prefix={symbol} value={goal} onChangeText={setGoal} keyboardType="decimal-pad" />
      <Input label="Already saved" prefix={symbol} value={start} onChangeText={setStart} keyboardType="decimal-pad" />
      <Input label="Monthly deposit" prefix={symbol} value={monthly} onChangeText={setMonthly} keyboardType="decimal-pad" />
      <Input label="Annual interest, %" value={rate} onChangeText={setRate} keyboardType="decimal-pad" />
      <Card style={{ alignItems: 'center' }}>
        {!valid ? (
          <AppText variant="body" muted center>Enter valid numbers (no negatives, goal above 0).</AppText>
        ) : s >= g ? (
          <AppText variant="h3">You already have enough!</AppText>
        ) : !reached ? (
          <AppText variant="body" muted center>With these numbers the goal is not reached within 100 years. Increase the monthly deposit.</AppText>
        ) : (
          <>
            <AppText variant="caption" muted>Time to reach the goal</AppText>
            <AppText variant="number">{Math.floor(months / 12)}y {months % 12}m</AppText>
            <AppText variant="caption" muted>around {prettyDate(addMonths(todayStr(), months))}</AppText>
          </>
        )}
      </Card>
      {reached ? (
        <Card style={{ marginTop: 16, paddingVertical: 4 }}>
          <KV label="Months" value={String(months)} />
          <KV label="Your deposits" value={money(deposits)} />
          <KV label="Interest earned" value={money(Math.max(0, bal - deposits))} />
          <KV label="Final amount" value={money(bal)} />
        </Card>
      ) : null}
    </Screen>
  );
}
