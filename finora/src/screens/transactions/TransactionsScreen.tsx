import React, { useState } from 'react';
import { FlatList, Pressable, TextInput, View } from 'react-native';
import { Plus, Search } from 'lucide-react-native';
import AppText from '../../components/AppText';
import Chips from '../../components/Chips';
import Header from '../../components/Header';
import { EmptyState } from '../../components/Rows';
import Screen from '../../components/Screen';
import TransactionCard from '../../components/TransactionCard';
import { EXPENSE_NAMES } from '../../data/Categories';
import { useApp } from '../../context/AppContext';
import { useNav } from '../../navigation/NavTypes';
import { byDateDesc } from '../../utils/finance';

const TYPES = ['All', 'Income', 'Expense'] as const;
const SORTS = ['Newest', 'Oldest', 'Highest', 'Lowest'] as const;
const CATS = ['All', 'Salary', ...EXPENSE_NAMES];

export default function TransactionsScreen() {
  const nav = useNav();
  const { colors, transactions, fmt } = useApp();
  const [query, setQuery] = useState('');
  const [type, setType] = useState<(typeof TYPES)[number]>('All');
  const [sort, setSort] = useState<(typeof SORTS)[number]>('Newest');
  const [cat, setCat] = useState('All');

  const q = query.trim().toLowerCase();
  const list = transactions
    .filter((t) => (type === 'All' ? true : t.type === type.toLowerCase()))
    .filter((t) => (cat === 'All' ? true : t.category === cat))
    .filter((t) => !q || t.title.toLowerCase().includes(q) || t.category.toLowerCase().includes(q) || t.note.toLowerCase().includes(q))
    .sort((a, b) => {
      if (sort === 'Oldest') return -byDateDesc(a, b);
      if (sort === 'Highest') return b.amount - a.amount;
      if (sort === 'Lowest') return a.amount - b.amount;
      return byDateDesc(a, b);
    });
  const shownIncome = list.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const shownExpense = list.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

  return (
    <Screen
      tab
      scroll={false}
      contentStyle={{ paddingBottom: 0 }}
      header={
        <Header
          title="Transactions"
          showBack={false}
          right={
            <Pressable
              onPress={() => nav.navigate('AddTransaction')}
              style={{ width: 40, height: 40, borderRadius: 14, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' }}
            >
              <Plus size={22} color={colors.onAccent} />
            </Pressable>
          }
        />
      }
    >
      <FlatList
        data={list}
        keyExtractor={(t) => t.id}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: 24 }}
        ListHeaderComponent={
          <View>
            <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: colors.inputBg, borderRadius: 14, borderWidth: 1.5, borderColor: colors.border, paddingHorizontal: 14, height: 50, marginBottom: 12 }}>
              <Search size={19} color={colors.sub} style={{ marginRight: 10 }} />
              <TextInput
                value={query}
                onChangeText={setQuery}
                placeholder="Search transactions"
                placeholderTextColor={colors.sub}
                style={{ flex: 1, color: colors.text, fontSize: 15 }}
              />
            </View>
            <Pressable onPress={() => nav.navigate('AdvancedSearch')} hitSlop={8} style={{ alignSelf: 'flex-end', marginBottom: 10 }}>
              <AppText variant="label" color={colors.tint}>Advanced search</AppText>
            </Pressable>
            <Chips options={TYPES} value={type} onChange={setType} scroll />
            <View style={{ height: 8 }} />
            <Chips options={CATS} value={cat} onChange={setCat} scroll />
            <View style={{ height: 8 }} />
            <Chips options={SORTS} value={sort} onChange={setSort} scroll />
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 14 }}>
              <AppText variant="caption" muted>{list.length} result{list.length === 1 ? '' : 's'}</AppText>
              <AppText variant="caption">
                <AppText variant="caption" color={colors.accent}>+{fmt(shownIncome)}</AppText>
                {'   '}
                <AppText variant="caption" color={colors.danger}>-{fmt(shownExpense)}</AppText>
              </AppText>
            </View>
          </View>
        }
        ListEmptyComponent={<EmptyState title="Nothing found" text="Try another search or clear the filters." />}
        renderItem={({ item }) => <TransactionCard tx={item} onPress={() => nav.navigate('TransactionDetails', { id: item.id })} />}
      />
    </Screen>
  );
}
