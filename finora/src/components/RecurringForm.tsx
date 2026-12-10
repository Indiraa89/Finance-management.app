import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Calendar, FileText, Tag } from 'lucide-react-native';
import AppText from './AppText';
import Button from './Button';
import Chips from './Chips';
import Input from './Input';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES, PAYMENT_METHODS } from '../data/Categories';
import { useApp } from '../context/AppContext';
import { Frequency, Recurring, TxType } from '../types/AppTypes';
import { addDays, isValidDateStr, todayStr } from '../utils/date';
import { parseAmount } from '../utils/format';

const FREQ = ['Weekly', 'Monthly', 'Yearly'] as const;

export default function RecurringForm({ initial, submitLabel, onSubmit }: { initial?: Recurring; submitLabel: string; onSubmit: (r: Omit<Recurring, 'id'>) => void }) {
  const { colors, symbol, toBase, toDisplay } = useApp();
  const [type, setType] = useState<TxType>(initial?.type ?? 'expense');
  const [title, setTitle] = useState(initial?.title ?? '');
  const [amount, setAmount] = useState(initial ? String(toDisplay(initial.amount)) : '');
  const [category, setCategory] = useState(initial?.category ?? 'Bills');
  const [frequency, setFrequency] = useState<Frequency>(initial?.frequency ?? 'Monthly');
  const [nextDate, setNextDate] = useState(initial?.nextDate ?? addDays(todayStr(), 7));
  const [method, setMethod] = useState(initial?.method ?? 'Card');
  const [note, setNote] = useState(initial?.note ?? '');
  const [submitted, setSubmitted] = useState(false);

  const val = parseAmount(amount);
  const errors = {
    title: title.trim().length === 0 ? 'Enter a name' : null,
    amount: val === null ? 'Enter an amount greater than 0' : null,
    date: !isValidDateStr(nextDate) ? 'Use format YYYY-MM-DD' : null,
  };
  const cats = (type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES).map((c) => c.name);

  const save = () => {
    setSubmitted(true);
    if (errors.title || errors.amount || errors.date || val === null) return;
    onSubmit({ type, title: title.trim(), amount: toBase(val), category, frequency, nextDate, method, note: note.trim() });
  };

  return (
    <View>
      <View style={{ flexDirection: 'row', backgroundColor: colors.track, borderRadius: 16, padding: 4, marginBottom: 20 }}>
        {(['expense', 'income'] as const).map((t) => {
          const active = type === t;
          return (
            <Pressable key={t} onPress={() => { setType(t); setCategory(t === 'income' ? 'Salary' : 'Bills'); }} style={{ flex: 1, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: active ? (t === 'income' ? colors.accent : colors.danger) : 'transparent' }}>
              <AppText variant="bodyBold" color={active ? (t === 'income' ? colors.onAccent : '#fff') : colors.sub}>{t === 'income' ? 'Income' : 'Expense'}</AppText>
            </Pressable>
          );
        })}
      </View>
      <Input label="Name" icon={Tag} value={title} onChangeText={setTitle} placeholder="e.g. Rent" autoCapitalize="sentences" error={submitted ? errors.title : null} />
      <Input label="Amount" prefix={symbol} value={amount} onChangeText={setAmount} placeholder="0.00" keyboardType="decimal-pad" error={submitted ? errors.amount : null} />
      <AppText variant="label" style={{ marginBottom: 8 }}>Repeats</AppText>
      <Chips options={FREQ} value={frequency} onChange={setFrequency} />
      <AppText variant="label" style={{ marginBottom: 8, marginTop: 8 }}>Category</AppText>
      <Chips options={cats} value={cats.includes(category) ? category : cats[0]} onChange={setCategory} />
      <View style={{ height: 8 }} />
      <Input label="Next due date" icon={Calendar} value={nextDate} onChangeText={setNextDate} placeholder="YYYY-MM-DD" keyboardType="numbers-and-punctuation" error={submitted ? errors.date : null} />
      <AppText variant="label" style={{ marginBottom: 8 }}>Payment method</AppText>
      <Chips options={PAYMENT_METHODS} value={method} onChange={setMethod} />
      <View style={{ height: 8 }} />
      <Input label="Note (optional)" icon={FileText} value={note} onChangeText={setNote} multiline autoCapitalize="sentences" />
      <Button title={submitLabel} variant="accent" onPress={save} />
    </View>
  );
}
