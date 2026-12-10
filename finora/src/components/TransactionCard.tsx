import React from 'react';
import { Pressable, View } from 'react-native';
import { getCategory } from '../data/Categories';
import { useApp } from '../context/AppContext';
import { Transaction } from '../types/AppTypes';
import { prettyDate } from '../utils/date';
import AppText from './AppText';

export default function TransactionCard({ tx, onPress }: { tx: Transaction; onPress?: () => void }) {
  const { colors, fmt } = useApp();
  const cat = getCategory(tx.category);
  const Icon = cat.icon;
  const isIncome = tx.type === 'income';
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card, borderRadius: 18, padding: 14,
        marginBottom: 10, opacity: pressed ? 0.85 : 1, borderWidth: 1, borderColor: colors.border,
      })}
    >
      <View style={{ width: 46, height: 46, borderRadius: 15, backgroundColor: cat.color + '22', alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
        <Icon size={22} color={cat.color} />
      </View>
      <View style={{ flex: 1 }}>
        <AppText variant="bodyBold" numberOfLines={1}>{tx.title}</AppText>
        <AppText variant="caption" muted style={{ marginTop: 2 }}>{tx.category} · {prettyDate(tx.date)}</AppText>
      </View>
      <AppText variant="bodyBold" color={isIncome ? colors.accent : colors.danger}>
        {isIncome ? '+' : '-'}{fmt(tx.amount)}
      </AppText>
    </Pressable>
  );
}
