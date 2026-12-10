import React, { useState } from 'react';
import { View } from 'react-native';
import { Calendar, Search } from 'lucide-react-native';
import AppText from '../../components/AppText';
import Button from '../../components/Button';
import Chips from '../../components/Chips';
import Header from '../../components/Header';
import Input from '../../components/Input';
import Screen from '../../components/Screen';
import { EXPENSE_NAMES, INCOME_CATEGORIES, PAYMENT_METHODS } from '../../data/Categories';
import { useNav } from '../../navigation/NavTypes';
import { isValidDateStr } from '../../utils/date';

const TYPES = ['All', 'Income', 'Expense'] as const;
const CATS = ['All', ...Array.from(new Set([...EXPENSE_NAMES, ...INCOME_CATEGORIES.map((c) => c.name)]))];
const METHODS = ['All', ...PAYMENT_METHODS];

export default function AdvancedSearchScreen() {
  const nav = useNav();
  const [query, setQuery] = useState('');
  const [type, setType] = useState<(typeof TYPES)[number]>('All');
  const [category, setCategory] = useState('All');
  const [method, setMethod] = useState('All');
  const [min, setMin] = useState('');
  const [max, setMax] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const bad = (s: string) => s.trim() !== '' && !(Number.isFinite(Number(s.replace(',', '.'))) && Number(s.replace(',', '.')) >= 0);
  const errors = {
    min: bad(min) ? 'Enter a number' : null,
    max: bad(max) ? 'Enter a number' : null,
    from: from.trim() !== '' && !isValidDateStr(from) ? 'Use YYYY-MM-DD' : null,
    to: to.trim() !== '' && !isValidDateStr(to) ? 'Use YYYY-MM-DD' : null,
    range: from.trim() !== '' && to.trim() !== '' && from > to ? '“From” must be before “To”' : null,
  };

  const search = () => {
    setSubmitted(true);
    if (Object.values(errors).some(Boolean)) return;
    nav.navigate('SearchResults', { query: query.trim(), type, category, method, min: min.trim(), max: max.trim(), from: from.trim(), to: to.trim() });
  };

  return (
    <Screen header={<Header title="Advanced Search" />} footer={<Button title="Search" variant="accent" icon={<Search size={18} color="#052E16" />} onPress={search} />}>
      <Input label="Text (name, category or note)" icon={Search} value={query} onChangeText={setQuery} placeholder="e.g. groceries" />
      <AppText variant="label" style={{ marginBottom: 8 }}>Type</AppText>
      <Chips options={TYPES} value={type} onChange={setType} />
      <AppText variant="label" style={{ marginBottom: 8, marginTop: 4 }}>Category</AppText>
      <Chips options={CATS} value={category} onChange={setCategory} />
      <AppText variant="label" style={{ marginBottom: 8, marginTop: 4 }}>Payment method</AppText>
      <Chips options={METHODS} value={method} onChange={setMethod} />
      <View style={{ flexDirection: 'row', gap: 12, marginTop: 8 }}>
        <View style={{ flex: 1 }}><Input label="Min amount" value={min} onChangeText={setMin} keyboardType="decimal-pad" error={submitted ? errors.min : null} /></View>
        <View style={{ flex: 1 }}><Input label="Max amount" value={max} onChangeText={setMax} keyboardType="decimal-pad" error={submitted ? errors.max : null} /></View>
      </View>
      <Input label="From date" icon={Calendar} value={from} onChangeText={setFrom} placeholder="YYYY-MM-DD" keyboardType="numbers-and-punctuation" error={submitted ? errors.from : null} />
      <Input label="To date" icon={Calendar} value={to} onChangeText={setTo} placeholder="YYYY-MM-DD" keyboardType="numbers-and-punctuation" error={submitted ? errors.to ?? errors.range : null} />
    </Screen>
  );
}
