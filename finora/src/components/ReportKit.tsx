import React from 'react';
import { Pressable, View } from 'react-native';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';
import AppText from './AppText';
import Card from './Card';
import { EmptyState } from './Rows';
import TransactionCard from './TransactionCard';
import { getCategory } from '../data/Categories';
import { useApp } from '../context/AppContext';
import { useNav } from '../navigation/NavTypes';
import { monthLabel, shiftMonthKey, todayStr } from '../utils/date';
import { Transaction } from '../types/AppTypes';
import { byDateDesc } from '../utils/finance';

export function MonthNav({ ym, onChange }: { ym: string; onChange: (ym: string) => void }) {
  const { colors } = useApp();
  const current = todayStr().slice(0, 7);
  const canNext = ym < current;
  const Btn = ({ dir, enabled }: { dir: -1 | 1; enabled: boolean }) => (
    <Pressable
      onPress={() => enabled && onChange(shiftMonthKey(ym, dir))}
      style={{ width: 40, height: 40, borderRadius: 14, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center', opacity: enabled ? 1 : 0.35 }}
    >
      {dir === -1 ? <ChevronLeft size={20} color={colors.text} /> : <ChevronRight size={20} color={colors.text} />}
    </Pressable>
  );
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
      <Btn dir={-1} enabled />
      <AppText variant="h3">{monthLabel(ym)}</AppText>
      <Btn dir={1} enabled={canNext} />
    </View>
  );
}

export function StatTriple({ income, expense, net }: { income: number; expense: number; net: number }) {
  const { colors, fmt } = useApp();
  const Cell = ({ label, value, color }: { label: string; value: string; color: string }) => (
    <View style={{ flex: 1 }}>
      <AppText variant="caption" muted>{label}</AppText>
      <AppText variant="bodyBold" color={color} numberOfLines={1} adjustsFontSizeToFit style={{ marginTop: 2 }}>{value}</AppText>
    </View>
  );
  return (
    <Card>
      <View style={{ flexDirection: 'row' }}>
        <Cell label="Income" value={fmt(income)} color={colors.accent} />
        <Cell label="Expenses" value={fmt(expense)} color={colors.danger} />
        <Cell label="Net" value={fmt(net, true)} color={net >= 0 ? colors.accent : colors.danger} />
      </View>
    </Card>
  );
}

export function KV({ label, value, color }: { label: string; value: string; color?: string }) {
  const { colors } = useApp();
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 11, borderBottomWidth: 1, borderBottomColor: colors.border }}>
      <AppText variant="body" muted style={{ flex: 1 }}>{label}</AppText>
      <AppText variant="bodyBold" color={color} style={{ marginLeft: 12 }}>{value}</AppText>
    </View>
  );
}

/** Rows with a proportional bar. onPressItem makes rows tappable. */
export function BarList({
  items, onPressItem, colorOf,
}: {
  items: { name: string; value: number }[];
  onPressItem?: (name: string) => void;
  colorOf?: (name: string) => string;
}) {
  const { colors, fmt } = useApp();
  const total = items.reduce((s, i) => s + i.value, 0);
  const max = Math.max(1, ...items.map((i) => i.value));
  if (items.length === 0) return <AppText variant="body" muted center>No data for this period.</AppText>;
  return (
    <View>
      {items.map((i) => {
        const col = colorOf ? colorOf(i.name) : getCategory(i.name).color;
        return (
          <Pressable key={i.name} onPress={() => onPressItem && onPressItem(i.name)} disabled={!onPressItem} style={{ paddingVertical: 8 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 }}>
              <AppText variant="bodyBold">{i.name}</AppText>
              <AppText variant="caption" muted>
                {total > 0 ? ((i.value / total) * 100).toFixed(1) : '0.0'}% · <AppText variant="bodyBold">{fmt(i.value)}</AppText>
              </AppText>
            </View>
            <View style={{ height: 8, borderRadius: 4, backgroundColor: colors.track, overflow: 'hidden' }}>
              <View style={{ width: `${(i.value / max) * 100}%`, height: 8, borderRadius: 4, backgroundColor: col }} />
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

export function TxList({ txs, limit, emptyText }: { txs: Transaction[]; limit?: number; emptyText?: string }) {
  const nav = useNav();
  const list = [...txs].sort(byDateDesc).slice(0, limit ?? txs.length);
  if (list.length === 0) return <EmptyState title="Nothing here" text={emptyText ?? 'No transactions for this selection.'} />;
  return (
    <View>
      {list.map((t) => (
        <TransactionCard key={t.id} tx={t} onPress={() => nav.navigate('TransactionDetails', { id: t.id })} />
      ))}
    </View>
  );
}
