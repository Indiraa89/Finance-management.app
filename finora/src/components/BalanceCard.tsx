import React from 'react';
import { View } from 'react-native';
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react-native';
import { useApp } from '../context/AppContext';
import AppText from './AppText';

export default function BalanceCard() {
  const { colors, fmt, balance, monthIncome, monthExpense, isDark } = useApp();
  const bg = isDark ? '#3F38C9' : colors.primary;
  const Stat = ({ label, value, up }: { label: string; value: string; up: boolean }) => (
    <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}>
      <View style={{ width: 34, height: 34, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.16)', alignItems: 'center', justifyContent: 'center', marginRight: 10 }}>
        {up ? <ArrowDownLeft size={18} color="#4ADE80" /> : <ArrowUpRight size={18} color="#FCA5A5" />}
      </View>
      <View>
        <AppText variant="caption" color="rgba(255,255,255,0.7)">{label}</AppText>
        <AppText variant="bodyBold" color="#FFFFFF">{value}</AppText>
      </View>
    </View>
  );
  return (
    <View style={{ backgroundColor: bg, borderRadius: 26, padding: 22, overflow: 'hidden' }}>
      <View style={{ position: 'absolute', right: -40, top: -40, width: 160, height: 160, borderRadius: 80, backgroundColor: 'rgba(255,255,255,0.07)' }} />
      <View style={{ position: 'absolute', right: 40, bottom: -60, width: 140, height: 140, borderRadius: 70, backgroundColor: 'rgba(34,197,94,0.18)' }} />
      <AppText variant="label" color="rgba(255,255,255,0.75)">Total Balance</AppText>
      <AppText variant="number" color="#FFFFFF" style={{ marginTop: 4, marginBottom: 20 }} adjustsFontSizeToFit numberOfLines={1}>
        {fmt(balance)}
      </AppText>
      <View style={{ flexDirection: 'row' }}>
        <Stat label="Income (month)" value={fmt(monthIncome)} up />
        <Stat label="Expenses (month)" value={fmt(monthExpense)} up={false} />
      </View>
    </View>
  );
}
