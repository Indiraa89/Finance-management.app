import React from 'react';
import { Pressable, View } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Activity, ArrowLeftRight, Home, LucideIcon, User, Wallet } from 'lucide-react-native';
import { useApp } from '../context/AppContext';
import AppText from './AppText';

const ICONS: Record<string, LucideIcon> = {
  Home, Statistics: Activity, Transactions: ArrowLeftRight, Budget: Wallet, Profile: User,
};

export default function BottomNavigation({ state, navigation }: BottomTabBarProps) {
  const { colors } = useApp();
  const insets = useSafeAreaInsets();
  return (
    <View
      style={{
        flexDirection: 'row', backgroundColor: colors.card, paddingTop: 10, paddingBottom: Math.max(insets.bottom, 10),
        borderTopWidth: 1, borderTopColor: colors.border,
      }}
    >
      {state.routes.map((route, index) => {
        const focused = state.index === index;
        const Icon = ICONS[route.name] ?? Home;
        const onPress = () => {
          const e = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!focused && !e.defaultPrevented) navigation.navigate(route.name as never);
        };
        return (
          <Pressable key={route.key} onPress={onPress} style={{ flex: 1, alignItems: 'center' }}>
            <View
              style={{
                paddingHorizontal: 16, paddingVertical: 6, borderRadius: 14,
                backgroundColor: focused ? colors.tintBg : 'transparent',
              }}
            >
              <Icon size={22} color={focused ? colors.tint : colors.sub} strokeWidth={focused ? 2.5 : 2} />
            </View>
            <AppText variant="caption" color={focused ? colors.tint : colors.sub} style={{ fontWeight: focused ? '700' : '500', marginTop: 2 }}>
              {route.name}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}
