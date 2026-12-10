import React from 'react';
import { Alert } from 'react-native';
import { Bell, Coins, Database, Globe, Info, MessageSquare, Moon, Receipt, RotateCcw, Wallet } from 'lucide-react-native';
import AppText from '../../components/AppText';
import Button from '../../components/Button';
import Card from '../../components/Card';
import Header from '../../components/Header';
import { MenuRow, SectionTitle, ToggleRow } from '../../components/Rows';
import Screen from '../../components/Screen';
import { CURRENCIES } from '../../utils/currencies';
import { useApp } from '../../context/AppContext';
import { useNav } from '../../navigation/NavTypes';

export default function AppSettingsScreen() {
  const nav = useNav();
  const { colors, settings, updateSettings, resetDemoData } = useApp();

  const reset = () =>
    Alert.alert('Reset demo data?', 'All transactions, budgets, goals, recurring payments, debts and notifications return to the demo values. Your account and settings stay.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Reset', style: 'destructive', onPress: resetDemoData },
    ]);

  return (
    <Screen header={<Header title="App Settings" />}>
      <Card style={{ paddingVertical: 2 }}>
        <MenuRow icon={Moon} label="Theme" value={settings.theme === 'dark' ? 'Dark' : 'Light'} onPress={() => nav.navigate('ThemeSettings')} />
        <MenuRow icon={Coins} label="Currency" value={`${CURRENCIES[settings.currency].symbol} ${settings.currency}`} onPress={() => nav.navigate('CurrencySettings')} />
        <MenuRow icon={Globe} label="Language" value={settings.language} onPress={() => nav.navigate('LanguageSettings')} last />
      </Card>

      <SectionTitle title="Notification Settings" />
      <Card style={{ paddingVertical: 2 }}>
        <ToggleRow icon={Receipt} label="Spending alerts" value={settings.notifySpending} onChange={(v) => updateSettings({ notifySpending: v })} />
        <ToggleRow icon={Wallet} label="Budget warnings" value={settings.notifyBudget} onChange={(v) => updateSettings({ notifyBudget: v })} />
        <ToggleRow icon={Bell} label="Reminders" value={settings.notifyReminders} onChange={(v) => updateSettings({ notifyReminders: v })} last />
      </Card>
      <AppText variant="caption" muted style={{ marginTop: 6 }}>These control in-app notifications only; no push notifications are sent.</AppText>

      <SectionTitle title="More" />
      <Card style={{ paddingVertical: 2 }}>
        <MenuRow icon={Database} label="Data & Backup" onPress={() => nav.navigate('DataHub')} />
        <MenuRow icon={MessageSquare} label="Feedback" onPress={() => nav.navigate('Feedback')} />
        <MenuRow icon={Info} label="About" onPress={() => nav.navigate('About')} last />
      </Card>

      <SectionTitle title="Data" />
      <Button title="Reset demo data" variant="danger" icon={<RotateCcw size={18} color={colors.danger} />} onPress={reset} />
    </Screen>
  );
}
