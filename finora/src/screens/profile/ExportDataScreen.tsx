import React from 'react';
import { Alert, Share, Text } from 'react-native';
import { Download, FileText } from 'lucide-react-native';
import Button from '../../components/Button';
import Card from '../../components/Card';
import Header from '../../components/Header';
import Screen from '../../components/Screen';
import { Banner } from '../../components/Rows';
import { useApp } from '../../context/AppContext';

export default function ExportDataScreen() {
  const { colors, transactions, budgets, goals, recurring, debts, balance } = useApp();
  const openingBalance = balance - transactions.reduce((s, t) => s + (t.type === 'income' ? t.amount : -t.amount), 0);
  const json = JSON.stringify({ app: 'Finora', version: 1, exportedAt: new Date().toISOString(), transactions, budgets, goals, recurring, debts, openingBalance }, null, 2);
  const csv = ['date,type,title,category,amount_usd,method,note']
    .concat(transactions.map((t) => [t.date, t.type, t.title, t.category, t.amount, t.method, t.note].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')))
    .join('\n');
  const share = async (message: string, title: string) => {
    try {
      await Share.share({ message, title });
    } catch {
      Alert.alert('Sharing failed', 'Could not open the share dialog.');
    }
  };
  return (
    <Screen header={<Header title="Export Data" />}>
      <Banner text={`Backup contains ${transactions.length} transactions, ${budgets.length} budgets, ${goals.length} goals, ${recurring.length} recurring payments and ${debts.length} debts. Amounts are in USD.`} />
      <Button title="Share JSON backup" variant="accent" icon={<Download size={18} color={colors.onAccent} />} onPress={() => share(json, 'Finora backup')} style={{ marginBottom: 10 }} />
      <Button title="Share transactions as CSV" variant="outline" icon={<FileText size={18} color={colors.tint} />} onPress={() => share(csv, 'Finora transactions.csv')} style={{ marginBottom: 16 }} />
      <Card>
        <Text selectable style={{ color: colors.sub, fontSize: 11.5, fontFamily: 'monospace' }}>{json.length > 1500 ? `${json.slice(0, 1500)}\n… (${json.length} characters in total)` : json}</Text>
      </Card>
    </Screen>
  );
}
