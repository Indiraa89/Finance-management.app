import React, { useState } from 'react';
import AppText from '../../components/AppText';
import Card from '../../components/Card';
import Header from '../../components/Header';
import Input from '../../components/Input';
import ProgressBar from '../../components/ProgressBar';
import Screen from '../../components/Screen';
import { KV } from '../../components/ReportKit';
import { useApp } from '../../context/AppContext';
import { CURRENCIES } from '../../utils/currencies';
import { formatNumber } from '../../utils/format';

const num = (s: string) => {
  const n = Number(s.trim().replace(',', '.'));
  return Number.isFinite(n) ? n : NaN;
};

export default function LoanCalculatorScreen() {
  const { settings, symbol, colors } = useApp();
  const cur = CURRENCIES[settings.currency];
  const money = (n: number) => `${cur.symbol}${formatNumber(n, cur.decimals)}`;
  const [amount, setAmount] = useState('5000');
  const [rate, setRate] = useState('12');
  const [months, setMonths] = useState('24');
  const p = num(amount), a = num(rate), n = Math.round(num(months));
  const valid = p > 0 && a >= 0 && n > 0 && n <= 600;
  const r = a / 1200;
  const payment = !valid ? 0 : r === 0 ? p / n : (p * r) / (1 - Math.pow(1 + r, -n));
  const total = payment * n;
  const interest = total - p;
  return (
    <Screen header={<Header title="Loan Calculator" />}>
      <Input label="Loan amount" prefix={symbol} value={amount} onChangeText={setAmount} keyboardType="decimal-pad" />
      <Input label="Annual interest rate, %" value={rate} onChangeText={setRate} keyboardType="decimal-pad" />
      <Input label="Term, months (1–600)" value={months} onChangeText={setMonths} keyboardType="number-pad" />
      <Card style={{ alignItems: 'center' }}>
        {!valid ? (
          <AppText variant="body" muted center>Enter valid numbers.</AppText>
        ) : (
          <>
            <AppText variant="caption" muted>Monthly payment</AppText>
            <AppText variant="number" adjustsFontSizeToFit numberOfLines={1}>{money(payment)}</AppText>
          </>
        )}
      </Card>
      {valid ? (
        <>
          <Card style={{ marginTop: 16 }}>
            <AppText variant="label" style={{ marginBottom: 8 }}>Interest share of total payments</AppText>
            <ProgressBar progress={total > 0 ? interest / total : 0} color={colors.danger} />
          </Card>
          <Card style={{ marginTop: 16, paddingVertical: 4 }}>
            <KV label="Total paid" value={money(total)} />
            <KV label="Principal" value={money(p)} />
            <KV label="Total interest" value={money(interest)} color={colors.danger} />
          </Card>
        </>
      ) : null}
    </Screen>
  );
}
