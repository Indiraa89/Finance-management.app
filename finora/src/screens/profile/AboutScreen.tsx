import React from 'react';
import { View } from 'react-native';
import { Wallet } from 'lucide-react-native';
import AppText from '../../components/AppText';
import Card from '../../components/Card';
import Header from '../../components/Header';
import Screen from '../../components/Screen';
import { SectionTitle } from '../../components/Rows';
import { KV } from '../../components/ReportKit';
import { useApp } from '../../context/AppContext';

export default function AboutScreen() {
  const { colors } = useApp();
  return (
    <Screen header={<Header title="About" />}>
      <View style={{ alignItems: 'center', marginBottom: 20 }}>
        <View style={{ width: 80, height: 80, borderRadius: 26, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' }}>
          <Wallet size={40} color={colors.accent} />
        </View>
        <AppText variant="h2" style={{ marginTop: 12 }}>Finora</AppText>
        <AppText variant="caption" muted>Version 1.0.0 · educational demo</AppText>
      </View>
      <Card style={{ paddingVertical: 4 }}>
        <KV label="Framework" value="React Native + Expo" />
        <KV label="Language" value="TypeScript (TSX)" />
        <KV label="Storage" value="AsyncStorage (on device)" />
        <KV label="Screens" value="83" />
      </Card>
      <SectionTitle title="What this demo does" />
      <Card><AppText variant="body" muted>Tracks income and expenses, budgets, savings goals, recurring payments and debts, and builds reports from your own data. Everything works offline.</AppText></Card>
      <SectionTitle title="Honest limits" />
      <Card>
        <AppText variant="body" muted>
          There is no server: accounts are local, passwords are stored unencrypted, no real e-mails or SMS are sent, and verification codes are shown on screen. Exchange rates are fixed sample values. The interface is English-only. Nothing here is financial advice.
        </AppText>
      </Card>
    </Screen>
  );
}
