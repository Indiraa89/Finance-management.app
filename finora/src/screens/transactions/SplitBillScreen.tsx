import React, { useState } from 'react';
import AppText from '../../components/AppText';
import Card from '../../components/Card';
import Chips from '../../components/Chips';
import Header from '../../components/Header';
import Input from '../../components/Input';
import Screen from '../../components/Screen';
import { KV } from '../../components/ReportKit';
import { useApp } from '../../context/AppContext';
import { CURRENCIES } from '../../utils/currencies';
import { formatNumber } from '../../utils/format';

const TIPS = ['0%', '5%', '10%', '15%', '20%'] as const;

export default function SplitBillScreen() {
  const { settings, symbol } = useApp();
  const cur = CURRENCIES[settings.currency];
  const money = (n: number) => `${cur.symbol}${formatNumber(n, cur.decimals === 0 ? 0 : 2)}`;
  const [total, setTotal] = useState('');
  const [people, setPeople] = useState('2');
  const [tip, setTip] = useState<(typeof TIPS)[number]>('10%');
  const t = Number(total.trim().replace(',', '.'));
  const n = Math.round(Number(people));
  const valid = Number.isFinite(t) && t > 0 && n >= 1 && n <= 100;
  const tipAmount = valid ? (t * parseInt(tip, 10)) / 100 : 0;
  const all = valid ? t + tipAmount : 0;
  return (
    <Screen header={<Header title="Split the Bill" />}>
      <Input label="Bill total" prefix={symbol} value={total} onChangeText={setTotal} placeholder="0.00" keyboardType="decimal-pad" />
      <Input label="Number of people (1–100)" value={people} onChangeText={setPeople} keyboardType="number-pad" />
      <AppText variant="label" style={{ marginBottom: 8 }}>Tip</AppText>
      <Chips options={TIPS} value={tip} onChange={setTip} />
      <Card style={{ alignItems: 'center', marginTop: 8 }}>
        <AppText variant="caption" muted>Each person pays</AppText>
        <AppText variant="number" adjustsFontSizeToFit numberOfLines={1}>{valid ? money(all / n) : '—'}</AppText>
      </Card>
      {valid ? (
        <Card style={{ marginTop: 16, paddingVertical: 4 }}>
          <KV label="Bill" value={money(t)} />
          <KV label={`Tip (${tip})`} value={money(tipAmount)} />
          <KV label="Total with tip" value={money(all)} />
        </Card>
      ) : null}
    </Screen>
  );
}
