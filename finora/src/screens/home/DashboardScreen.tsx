import React from 'react';
import { Pressable, View } from 'react-native';
import { Activity, Bell, Calculator, ChevronRight, Landmark, LucideIcon, PiggyBank, Plus, Repeat } from 'lucide-react-native';
import AppText from '../../components/AppText';
import BalanceCard from '../../components/BalanceCard';
import Button from '../../components/Button';
import Card from '../../components/Card';
import { BarChart } from '../../components/Charts';
import ProgressBar from '../../components/ProgressBar';
import { EmptyState, SectionTitle } from '../../components/Rows';
import Screen from '../../components/Screen';
import TransactionCard from '../../components/TransactionCard';
import { useApp } from '../../context/AppContext';
import { useNav } from '../../navigation/NavTypes';
import { useTabNav } from '../../navigation/TabNav';
import { buildSeries, byDateDesc } from '../../utils/finance';

export default function DashboardScreen() {
  const nav = useNav();
  const tabs = useTabNav();
  const { colors, user, transactions, unread, fmt, goals, totalSaved } = useApp();
  const week = buildSeries(transactions, 'Week');
  const weekSpent = week.reduce((s, p) => s + p.expense, 0);
  const recent = [...transactions].sort(byDateDesc).slice(0, 5);
  const target = goals.reduce((s, g) => s + g.target, 0);
  const firstName = (user?.name ?? '').split(' ')[0] || 'there';

  return (
    <Screen tab>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
        <View>
          <AppText variant="caption" muted>Welcome back,</AppText>
          <AppText variant="h2">Hello, {firstName} 👋</AppText>
        </View>
        <Pressable
          onPress={() => nav.navigate('Notifications')}
          style={{ width: 46, height: 46, borderRadius: 16, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.border }}
        >
          <Bell size={21} color={colors.text} />
          {unread > 0 ? (
            <View style={{ position: 'absolute', top: 7, right: 7, minWidth: 17, height: 17, borderRadius: 9, backgroundColor: colors.danger, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3 }}>
              <AppText variant="caption" color="#fff" style={{ fontSize: 10, fontWeight: '800' }}>{unread}</AppText>
            </View>
          ) : null}
        </Pressable>
      </View>

      <BalanceCard />

      <Button
        title="Add Transaction"
        variant="accent"
        icon={<Plus size={20} color={colors.onAccent} />}
        onPress={() => nav.navigate('AddTransaction')}
        style={{ marginTop: 16 }}
      />

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 16 }}>
        {([
          ['Reports', Activity, 'ReportsHub'],
          ['Bills', Repeat, 'RecurringList'],
          ['Debts', Landmark, 'DebtsList'],
          ['Tools', Calculator, 'ToolsHub'],
        ] as [string, LucideIcon, 'ReportsHub' | 'RecurringList' | 'DebtsList' | 'ToolsHub'][]).map(([label, Icon, route]) => (
          <Pressable key={label} onPress={() => nav.navigate(route)} style={{ width: '23.5%', alignItems: 'center', paddingVertical: 12, borderRadius: 18, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border }}>
            <Icon size={22} color={colors.tint} />
            <AppText variant="caption" style={{ marginTop: 4, fontWeight: '600' }}>{label}</AppText>
          </Pressable>
        ))}
      </View>

      <SectionTitle title="Spending · last 7 days" />
      <Card>
        <AppText variant="h2">{fmt(weekSpent)}</AppText>
        <AppText variant="caption" muted style={{ marginBottom: 10 }}>Total expenses this week</AppText>
        <BarChart data={week} showIncome={false} height={150} />
      </Card>

      <SectionTitle title="Savings" />
      <Card onPress={() => nav.navigate('SavingsOverview')}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View style={{ width: 46, height: 46, borderRadius: 15, backgroundColor: colors.tintBg, alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
            <PiggyBank size={24} color={colors.tint} />
          </View>
          <View style={{ flex: 1 }}>
            <AppText variant="bodyBold">{fmt(totalSaved)} saved</AppText>
            <AppText variant="caption" muted>of {fmt(target)} in {goals.length} goal{goals.length === 1 ? '' : 's'}</AppText>
          </View>
          <ChevronRight size={20} color={colors.sub} />
        </View>
        <View style={{ marginTop: 14 }}>
          <ProgressBar progress={target > 0 ? totalSaved / target : 0} />
        </View>
      </Card>

      <SectionTitle title="Recent Transactions" action="See all" onAction={() => tabs.navigate('Transactions')} />
      {recent.length === 0 ? (
        <EmptyState title="No transactions yet" text="Tap “Add Transaction” to record your first one." />
      ) : (
        recent.map((t) => <TransactionCard key={t.id} tx={t} onPress={() => nav.navigate('TransactionDetails', { id: t.id })} />)
      )}
    </Screen>
  );
}
