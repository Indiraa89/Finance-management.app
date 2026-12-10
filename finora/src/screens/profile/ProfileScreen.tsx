import React from 'react';
import { Alert, View } from 'react-native';
import { Award, Bell, Calculator, Database, Gauge, Info, LifeBuoy, Landmark, LogOut, MessageSquare, PiggyBank, Settings, Shield, User } from 'lucide-react-native';
import AppText from '../../components/AppText';
import Avatar from '../../components/Avatar';
import Button from '../../components/Button';
import Card from '../../components/Card';
import Header from '../../components/Header';
import { MenuRow } from '../../components/Rows';
import Screen from '../../components/Screen';
import { useApp } from '../../context/AppContext';
import { useNav } from '../../navigation/NavTypes';

export default function ProfileScreen() {
  const nav = useNav();
  const { colors, user, balance, totalSaved, fmt, unread, logout } = useApp();
  const doLogout = () =>
    Alert.alert('Log out?', 'You will need to log in again.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log out',
        style: 'destructive',
        onPress: async () => {
          await logout();
          nav.reset({ index: 0, routes: [{ name: 'Login' }] });
        },
      },
    ]);
  return (
    <Screen tab header={<Header title="Profile" showBack={false} />}>
      <Card style={{ alignItems: 'center', paddingVertical: 24 }}>
        <Avatar size={92} />
        <AppText variant="h2" style={{ marginTop: 12 }}>{user?.name}</AppText>
        <AppText variant="body" muted>{user?.email}</AppText>
        <Button title="Edit Profile" variant="outline" onPress={() => nav.navigate('EditProfile')} style={{ height: 44, marginTop: 16, paddingHorizontal: 28 }} />
        <View style={{ flexDirection: 'row', marginTop: 20, width: '100%' }}>
          <View style={{ flex: 1, alignItems: 'center' }}>
            <AppText variant="caption" muted>Balance</AppText>
            <AppText variant="bodyBold">{fmt(balance)}</AppText>
          </View>
          <View style={{ width: 1, backgroundColor: colors.border }} />
          <View style={{ flex: 1, alignItems: 'center' }}>
            <AppText variant="caption" muted>Saved</AppText>
            <AppText variant="bodyBold">{fmt(totalSaved)}</AppText>
          </View>
        </View>
      </Card>

      <AppText variant="h3" style={{ marginTop: 24, marginBottom: 6 }}>Account Settings</AppText>
      <Card style={{ paddingVertical: 2 }}>
        <MenuRow icon={User} label="Edit Profile" onPress={() => nav.navigate('EditProfile')} />
        <MenuRow icon={Bell} label="Notifications" value={unread > 0 ? `${unread} new` : undefined} onPress={() => nav.navigate('Notifications')} />
        <MenuRow icon={PiggyBank} label="Savings Goals" onPress={() => nav.navigate('SavingsOverview')} />
        <MenuRow icon={Shield} label="Security" onPress={() => nav.navigate('Security')} />
        <MenuRow icon={Settings} label="App Settings" onPress={() => nav.navigate('AppSettings')} />
        <MenuRow icon={LifeBuoy} label="Help & Support" onPress={() => nav.navigate('Help')} last />
      </Card>
      <AppText variant="h3" style={{ marginTop: 24, marginBottom: 6 }}>More</AppText>
      <Card style={{ paddingVertical: 2 }}>
        <MenuRow icon={Gauge} label="Financial Health" onPress={() => nav.navigate('FinancialHealth')} />
        <MenuRow icon={Landmark} label="Net Worth" onPress={() => nav.navigate('NetWorth')} />
        <MenuRow icon={Award} label="Achievements" onPress={() => nav.navigate('Achievements')} />
        <MenuRow icon={Calculator} label="Tools" onPress={() => nav.navigate('ToolsHub')} />
        <MenuRow icon={Database} label="Data & Backup" onPress={() => nav.navigate('DataHub')} />
        <MenuRow icon={MessageSquare} label="Feedback" onPress={() => nav.navigate('Feedback')} />
        <MenuRow icon={Info} label="About" onPress={() => nav.navigate('About')} last />
      </Card>
      <Button
        title="Log out"
        variant="danger"
        icon={<LogOut size={18} color={colors.danger} />}
        onPress={doLogout}
        style={{ marginTop: 20 }}
      />
    </Screen>
  );
}
