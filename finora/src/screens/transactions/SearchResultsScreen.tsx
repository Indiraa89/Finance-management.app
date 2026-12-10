import React from 'react';
import { RouteProp, useRoute } from '@react-navigation/native';
import AppText from '../../components/AppText';
import Header from '../../components/Header';
import Screen from '../../components/Screen';
import { StatTriple, TxList } from '../../components/ReportKit';
import { useApp } from '../../context/AppContext';
import { RootStackParamList } from '../../navigation/NavTypes';
import { totals } from '../../utils/reports';

export default function SearchResultsScreen() {
  const { params: p } = useRoute<RouteProp<RootStackParamList, 'SearchResults'>>();
  const { transactions, toBase } = useApp();
  const q = p.query.toLowerCase();
  const min = p.min !== '' ? toBase(Number(p.min.replace(',', '.'))) : null;
  const max = p.max !== '' ? toBase(Number(p.max.replace(',', '.'))) : null;
  const list = transactions.filter((t) => {
    if (p.type !== 'All' && t.type !== p.type.toLowerCase()) return false;
    if (p.category !== 'All' && t.category !== p.category) return false;
    if (p.method !== 'All' && t.method !== p.method) return false;
    if (min !== null && t.amount < min - 0.0001) return false;
    if (max !== null && t.amount > max + 0.0001) return false;
    if (p.from !== '' && t.date < p.from) return false;
    if (p.to !== '' && t.date > p.to) return false;
    if (q && !(t.title.toLowerCase().includes(q) || t.category.toLowerCase().includes(q) || t.note.toLowerCase().includes(q))) return false;
    return true;
  });
  return (
    <Screen header={<Header title="Search Results" />}>
      <AppText variant="caption" muted style={{ marginBottom: 12 }}>{list.length} transaction{list.length === 1 ? '' : 's'} found</AppText>
      <StatTriple {...totals(list)} />
      <AppText variant="h3" style={{ marginTop: 20, marginBottom: 12 }}>Matches</AppText>
      <TxList txs={list} limit={100} emptyText="Nothing matches these filters. Go back and loosen them." />
    </Screen>
  );
}
