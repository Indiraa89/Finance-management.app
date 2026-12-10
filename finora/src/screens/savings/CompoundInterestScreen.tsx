import React, { useState } from 'react';
import AppText from '../../components/AppText';
import Card from '../../components/Card';
import { BarChart } from '../../components/Charts';
import Header from '../../components/Header';
import Input from '../../components/Input';
import Screen from '../../components/Screen';
import { KV } from '../../components/ReportKit';
import { useApp } from '../../context/AppContext';
import { CURRENCIES } from '../../utils/currencies';
import { formatNumber } from '../../utils/format';
import { SeriesPoint } from '../../utils/finance';

const num = (s: string) => {
  const n = Number(s.trim().replace(',', '.'));
  return Number.isFinite(n) ? n : NaN;
};

export default function CompoundInterestScreen() {
  const { settings, symbol, colors } = useApp();
  const cur = CURRENCIES[settings.currency];
  const money = (n: number) => `${cur.symbol}${formatNumber(n, cur.decimals)}`;
  const [start, setStart] = useState('1000');
  const [monthly, setMonthly] = useState('200');
  const [rate, setRate] = useState('7');
  const [years, setYears] = useState('10');
  const p = num(start), m = num(monthly), r = num(rate), y = Math.round(num(years));
  const valid = p >= 0 && m >= 0 && r >= 0 && y > 0 && y <= 60;
  const yearly: number[] = [];
  let bal = p;
  if (valid) {
    for (let i = 1; i <= y; i++) {
      for (let k = 0; k < 12; k++) bal = bal * (1 + r / 1200) + m;
      yearly.push(bal);
    }
  }
  const deposits = p + m * 12 * (valid ? y : 0);
  const step = Math.max(1, Math.ceil(yearly.length / 12));
  const points: SeriesPoint[] = yearly.map((v, i) => ({ label: String(i + 1), income: v, expense: 0 })).filter((_, i) => i % step === 0 || i === yearly.length - 1);
  return (
    <Screen header={<Header title="Compound Interest" />}>
      <Input label="Starting amount" prefix={symbol} value={start} onChangeText={setStart} keyboardType="decimal-pad" />
      <Input label="Monthly deposit" prefix={symbol} value={monthly} onChangeText={setMonthly} keyboardType="decimal-pad" />
      <Input label="Annual interest, %" value={rate} onChangeText={setRate} keyboardType="decimal-pad" />
      <Input label="Years (1–60)" value={years} onChangeText={setYears} keyboardType="number-pad" />
      <Card style={{ alignItems: 'center' }}>
        {valid ? (
          <>
            <AppText variant="caption" muted>Balance after {y} years</AppText>
            <AppText variant="number" color={colors.accent} adjustsFontSizeToFit numberOfLines={1}>{money(bal)}</AppText>
          </>
        ) : (
          <AppText variant="body" muted center>Enter valid numbers.</AppText>
        )}
      </Card>
      {valid ? (
        <>
          <Card style={{ marginTop: 16 }}>
            <AppText variant="label" style={{ marginBottom: 8 }}>Balance by year</AppText>
            <BarChart data={points} />
          </Card>
          <Card style={{ marginTop: 16, paddingVertical: 4 }}>
            <KV label="Your deposits" value={money(deposits)} />
            <KV label="Interest earned" value={money(bal - deposits)} color={colors.accent} />
            <KV label="Final balance" value={money(bal)} />
          </Card>
        </>
      ) : null}
    </Screen>
  );
}
