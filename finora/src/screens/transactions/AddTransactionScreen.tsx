import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { Calendar, FileText, Tag } from 'lucide-react-native';
import AppText from '../../components/AppText';
import Button from '../../components/Button';
import Chips from '../../components/Chips';
import Header from '../../components/Header';
import Input from '../../components/Input';
import Screen from '../../components/Screen';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES, PAYMENT_METHODS } from '../../data/Categories';
import { useApp } from '../../context/AppContext';
import { goSuccess, RootStackParamList, useNav } from '../../navigation/NavTypes';
import { TxType } from '../../types/AppTypes';
import { addDays, isValidDateStr, todayStr } from '../../utils/date';
import { parseAmount } from '../../utils/format';

export default function AddTransactionScreen() {
  const nav = useNav();
  const { params } = useRoute<RouteProp<RootStackParamList, 'AddTransaction'>>();
  const { colors, symbol, transactions, toBase, toDisplay, addTransaction, updateTransaction } = useApp();
  const editing = params?.id ? transactions.find((t) => t.id === params.id) : undefined;

  const [type, setType] = useState<TxType>(editing?.type ?? params?.type ?? 'expense');
  const [amount, setAmount] = useState(editing ? String(toDisplay(editing.amount)) : '');
  const [title, setTitle] = useState(editing?.title ?? '');
  const [category, setCategory] = useState(editing?.category ?? 'Food');
  const [date, setDate] = useState(editing?.date ?? todayStr());
  const [method, setMethod] = useState(editing?.method ?? 'Card');
  const [note, setNote] = useState(editing?.note ?? '');
  const [submitted, setSubmitted] = useState(false);

  const cats = (type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES).map((c) => c.name);
  const amountVal = parseAmount(amount);
  const errors = {
    amount: amountVal === null ? 'Enter an amount greater than 0' : null,
    title: title.trim().length === 0 ? 'Enter a name' : null,
    date: !isValidDateStr(date) ? 'Use format YYYY-MM-DD' : date > todayStr() ? 'Date cannot be in the future' : null,
  };

  const switchType = (t: TxType) => {
    setType(t);
    setCategory(t === 'income' ? 'Salary' : 'Food');
  };

  const save = () => {
    setSubmitted(true);
    if (errors.amount || errors.title || errors.date || amountVal === null) return;
    const payload = { type, title: title.trim(), amount: toBase(amountVal), category, date, method, note: note.trim() };
    if (editing) {
      updateTransaction({ ...payload, id: editing.id });
      goSuccess(nav, 'Transaction updated', 'Your balance and statistics were recalculated.');
    } else {
      addTransaction(payload);
      goSuccess(nav, 'Transaction saved', 'Your balance and statistics were updated.');
    }
  };

  return (
    <Screen
      header={<Header title={editing ? 'Edit Transaction' : 'Add Transaction'} />}
      footer={<Button title="Save Transaction" variant="accent" onPress={save} />}
    >
      <View style={{ flexDirection: 'row', backgroundColor: colors.track, borderRadius: 16, padding: 4, marginBottom: 20 }}>
        {(['expense', 'income'] as const).map((t) => {
          const active = type === t;
          return (
            <Pressable
              key={t}
              onPress={() => switchType(t)}
              style={{ flex: 1, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: active ? (t === 'income' ? colors.accent : colors.danger) : 'transparent' }}
            >
              <AppText variant="bodyBold" color={active ? (t === 'income' ? colors.onAccent : '#fff') : colors.sub}>
                {t === 'income' ? 'Income' : 'Expense'}
              </AppText>
            </Pressable>
          );
        })}
      </View>

      <Input label="Amount" prefix={symbol} value={amount} onChangeText={setAmount} placeholder="0.00" keyboardType="decimal-pad" error={submitted ? errors.amount : null} />
      <Input label="Name" icon={Tag} value={title} onChangeText={setTitle} placeholder="e.g. Groceries" autoCapitalize="sentences" error={submitted ? errors.title : null} />

      <AppText variant="label" style={{ marginBottom: 8 }}>Category</AppText>
      <Chips options={cats} value={cats.includes(category) ? category : cats[0]} onChange={setCategory} />

      <View style={{ height: 8 }} />
      <Input label="Date" icon={Calendar} value={date} onChangeText={setDate} placeholder="YYYY-MM-DD" keyboardType="numbers-and-punctuation" error={submitted ? errors.date : null} />
      <View style={{ flexDirection: 'row', marginTop: -8, marginBottom: 16 }}>
        <Pressable onPress={() => setDate(todayStr())} style={{ marginRight: 14 }}>
          <AppText variant="label" color={colors.tint}>Today</AppText>
        </Pressable>
        <Pressable onPress={() => setDate(addDays(todayStr(), -1))}>
          <AppText variant="label" color={colors.tint}>Yesterday</AppText>
        </Pressable>
      </View>

      <AppText variant="label" style={{ marginBottom: 8 }}>Payment method</AppText>
      <Chips options={PAYMENT_METHODS} value={method} onChange={setMethod} />

      <View style={{ height: 8 }} />
      <Input label="Description (optional)" icon={FileText} value={note} onChangeText={setNote} placeholder="Add a note" multiline autoCapitalize="sentences" />
    </Screen>
  );
}
