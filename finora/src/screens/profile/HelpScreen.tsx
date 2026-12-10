import React, { useState } from 'react';
import { Alert, Linking, Pressable, View } from 'react-native';
import { ChevronDown, ChevronRight, Mail } from 'lucide-react-native';
import AppText from '../../components/AppText';
import Button from '../../components/Button';
import Card from '../../components/Card';
import Header from '../../components/Header';
import { SectionTitle } from '../../components/Rows';
import Screen from '../../components/Screen';
import { useApp } from '../../context/AppContext';

const FAQ = [
  ['How do I add a transaction?', 'Tap “Add Transaction” on the Home screen or the + button on the Transactions tab. Balance and statistics update immediately.'],
  ['How do budgets work?', 'Create a budget with a limit, period and category. Expenses in that category are counted automatically and you get a warning at 80% and 100%.'],
  ['Where is my data stored?', 'Only on this device (AsyncStorage). There is no server or cloud sync in this demo.'],
  ['How do I change the currency?', 'Profile → App Settings → Currency. Rates are fixed demo values.'],
  ['I forgot my password', 'Use “Forgot Password?” on the login screen. In demo mode the 6-digit code is shown on screen instead of being e-mailed.'],
];

const PRIVACY =
  'Finora is a demo app. It keeps your account, transactions, budgets and goals only in local storage on this device. Nothing is sent to a server, and no analytics or advertising SDKs are used. Uninstalling the app or clearing its data removes everything.';
const TERMS =
  'This app is provided for educational demonstration purposes only, without warranty. It is not financial advice and must not be used to manage real money or store real passwords. Exchange rates are fixed sample values.';

function Accordion({ title, body }: { title: string; body: string }) {
  const { colors } = useApp();
  const [open, setOpen] = useState(false);
  return (
    <View style={{ borderBottomWidth: 1, borderBottomColor: colors.border }}>
      <Pressable onPress={() => setOpen(!open)} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 14 }}>
        <AppText variant="bodyBold" style={{ flex: 1 }}>{title}</AppText>
        {open ? <ChevronDown size={18} color={colors.sub} /> : <ChevronRight size={18} color={colors.sub} />}
      </Pressable>
      {open ? <AppText variant="body" muted style={{ paddingBottom: 14 }}>{body}</AppText> : null}
    </View>
  );
}

export default function HelpScreen() {
  const contact = async () => {
    try {
      await Linking.openURL('mailto:support@finora.app?subject=Finora%20support');
    } catch {
      Alert.alert('No email app found', 'Write to support@finora.app (demo address — no real inbox is attached).');
    }
  };
  return (
    <Screen header={<Header title="Help & Support" />}>
      <SectionTitle title="FAQ" />
      <Card style={{ paddingVertical: 0 }}>
        {FAQ.map(([q, a]) => <Accordion key={q} title={q} body={a} />)}
      </Card>

      <SectionTitle title="Contact Support" />
      <Card>
        <AppText variant="body" muted style={{ marginBottom: 12 }}>
          Questions? Open your email app. This is a demo address, so no real reply will arrive.
        </AppText>
        <Button title="support@finora.app" variant="outline" icon={<Mail size={18} color="#6B7194" />} onPress={contact} />
      </Card>

      <SectionTitle title="Legal" />
      <Card style={{ paddingVertical: 0 }}>
        <Accordion title="Privacy Policy" body={PRIVACY} />
        <Accordion title="Terms & Conditions" body={TERMS} />
      </Card>
    </Screen>
  );
}
