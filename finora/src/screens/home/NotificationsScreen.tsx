import React from 'react';
import { Pressable, View } from 'react-native';
import { Bell, LucideIcon, Receipt, Wallet } from 'lucide-react-native';
import AppText from '../../components/AppText';
import Card from '../../components/Card';
import Header from '../../components/Header';
import { EmptyState } from '../../components/Rows';
import Screen from '../../components/Screen';
import { useApp } from '../../context/AppContext';
import { timeAgo } from '../../utils/date';

export default function NotificationsScreen() {
  const { colors, notifications, markRead, markAllRead, clearNotifications, unread } = useApp();
  const icons: Record<string, { icon: LucideIcon; color: string }> = {
    spending: { icon: Receipt, color: '#F97316' },
    budget: { icon: Wallet, color: colors.danger },
    reminder: { icon: Bell, color: colors.tint },
  };

  return (
    <Screen header={<Header title="Notifications" />}>
      {notifications.length > 0 ? (
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 14 }}>
          <Pressable onPress={markAllRead} disabled={unread === 0} hitSlop={8}>
            <AppText variant="label" color={unread === 0 ? colors.sub : colors.tint}>Mark all as read</AppText>
          </Pressable>
          <Pressable onPress={clearNotifications} hitSlop={8}>
            <AppText variant="label" color={colors.danger}>Clear all</AppText>
          </Pressable>
        </View>
      ) : null}
      {notifications.length === 0 ? (
        <EmptyState title="You're all caught up" text="Spending alerts, budget warnings and reminders will appear here." />
      ) : (
        notifications.map((n) => {
          const meta = icons[n.kind];
          const Icon = meta.icon;
          return (
            <Card key={n.id} onPress={() => markRead(n.id)} style={{ marginBottom: 12, flexDirection: 'row', opacity: n.read ? 0.7 : 1 }}>
              <View style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: meta.color + '22', alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
                <Icon size={21} color={meta.color} />
              </View>
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <AppText variant="bodyBold" style={{ flex: 1 }}>{n.title}</AppText>
                  {!n.read ? <View style={{ width: 9, height: 9, borderRadius: 5, backgroundColor: colors.accent }} /> : null}
                </View>
                <AppText variant="caption" muted style={{ marginTop: 2, lineHeight: 18 }}>{n.body}</AppText>
                <AppText variant="caption" muted style={{ marginTop: 6, fontSize: 11.5 }}>{timeAgo(n.createdAt)}</AppText>
              </View>
            </Card>
          );
        })
      )}
    </Screen>
  );
}
