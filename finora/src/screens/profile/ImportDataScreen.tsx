import React, { useState } from 'react';
import { Alert } from 'react-native';
import Button from '../../components/Button';
import Header from '../../components/Header';
import Input from '../../components/Input';
import Screen from '../../components/Screen';
import { Banner } from '../../components/Rows';
import { useApp } from '../../context/AppContext';
import { goSuccess, useNav } from '../../navigation/NavTypes';

export default function ImportDataScreen() {
  const nav = useNav();
  const { importData } = useApp();
  const [text, setText] = useState('');
  const [error, setError] = useState<string | null>(null);
  const run = () => {
    if (text.trim() === '') {
      setError('Paste the JSON backup first');
      return;
    }
    Alert.alert('Replace current data?', 'Transactions, budgets, goals, recurring payments and debts will be replaced by the backup.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Import', style: 'destructive',
        onPress: () => {
          const err = importData(text);
          if (err) setError(err);
          else goSuccess(nav, 'Backup imported', 'Your data was restored from the backup.');
        },
      },
    ]);
  };
  return (
    <Screen header={<Header title="Import Data" />} footer={<Button title="Validate & Import" variant="accent" onPress={run} />}>
      <Banner text="Paste a JSON backup created by “Export Data”. Invalid files are rejected and nothing is changed." />
      <Input label="Backup JSON" value={text} onChangeText={(t) => { setText(t); setError(null); }} multiline placeholder='{ "transactions": [...] }' error={error} />
    </Screen>
  );
}
