import React from 'react';
import AppText from '../../components/AppText';
import Card from '../../components/Card';
import Header from '../../components/Header';
import Screen from '../../components/Screen';
import { SectionTitle } from '../../components/Rows';
import { BarList, KV } from '../../components/ReportKit';
import { useApp } from '../../context/AppContext';

export default function NetWorthScreen() {
  const { colors, balance, totalSaved, debts, fmt } = useApp();
  const owed = debts.filter((d) => d.kind === 'owed').reduce((s, d) => s + d.total - d.paid, 0);
  const owe = debts.filter((d) => d.kind === 'owe').reduce((s, d) => s + d.total - d.paid, 0);
  const assets = Math.max(0, balance) + totalSaved + owed;
  const net = assets - owe + Math.min(0, balance);
  return (
    <Screen header={<Header title="Net Worth" />}>
      <Card style={{ alignItems: 'center' }}>
        <AppText variant="caption" muted>Net worth</AppText>
        <AppText variant="number" color={net >= 0 ? colors.accent : colors.danger} adjustsFontSizeToFit numberOfLines={1}>{fmt(net)}</AppText>
      </Card>
      <SectionTitle title="Assets" />
      <Card><BarList colorOf={() => colors.accent} items={[{ name: 'Main balance', value: Math.max(0, balance) }, { name: 'Savings goals', value: totalSaved }, { name: 'Owed to me', value: owed }].filter((i) => i.value > 0)} /></Card>
      <SectionTitle title="Liabilities" />
      <Card><BarList colorOf={() => colors.danger} items={owe > 0 ? [{ name: 'Debts I owe', value: owe }] : []} /></Card>
      <Card style={{ marginTop: 16, paddingVertical: 4 }}>
        <KV label="Total assets" value={fmt(assets)} color={colors.accent} />
        <KV label="Total liabilities" value={fmt(owe)} color={colors.danger} />
        <KV label="Net worth" value={fmt(net)} />
      </Card>
    </Screen>
  );
}
