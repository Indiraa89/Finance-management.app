import React from 'react';
import { View } from 'react-native';
import { Activity, LucideIcon, PiggyBank, Receipt, TrendingUp, Wallet } from 'lucide-react-native';
import { useApp } from '../context/AppContext';

const ICONS: LucideIcon[] = [Wallet, Receipt, PiggyBank, Activity];

/** Simple vector-style illustration built from native views (no image assets needed). */
export default function Illustration({ variant = 0, size = 260 }: { variant?: 0 | 1 | 2 | 3; size?: number }) {
  const { colors, isDark } = useApp();
  const Icon = ICONS[variant];
  const card = isDark ? '#3F38C9' : colors.primary;
  const bars = [0.4, 0.7, 0.55, 0.9];
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ position: 'absolute', width: size * 0.92, height: size * 0.92, borderRadius: size, backgroundColor: colors.tintBg }} />
      <View style={{ position: 'absolute', top: size * 0.06, left: size * 0.08, width: 22, height: 22, borderRadius: 11, backgroundColor: colors.accent, opacity: 0.8 }} />
      <View style={{ position: 'absolute', bottom: size * 0.1, right: size * 0.1, width: 34, height: 34, borderRadius: 17, backgroundColor: colors.warn, opacity: 0.85 }} />
      <View
        style={{
          width: size * 0.56, height: size * 0.68, borderRadius: 30, backgroundColor: card, alignItems: 'center',
          justifyContent: 'center', transform: [{ rotate: '-6deg' }],
          shadowColor: colors.shadow, shadowOpacity: 0.25, shadowRadius: 18, shadowOffset: { width: 0, height: 10 }, elevation: 8,
        }}
      >
        <View style={{ width: 84, height: 84, borderRadius: 28, backgroundColor: 'rgba(255,255,255,0.15)', alignItems: 'center', justifyContent: 'center' }}>
          <Icon size={46} color="#FFFFFF" />
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'flex-end', marginTop: 22, height: 40 }}>
          {bars.map((b, i) => (
            <View key={i} style={{ width: 10, height: 40 * b, borderRadius: 4, marginHorizontal: 4, backgroundColor: i === 3 ? colors.accent : 'rgba(255,255,255,0.4)' }} />
          ))}
        </View>
      </View>
      <View
        style={{
          position: 'absolute', top: size * 0.12, right: size * 0.04, width: 54, height: 54, borderRadius: 27,
          backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center',
          shadowColor: colors.shadow, shadowOpacity: 0.2, shadowRadius: 10, elevation: 6,
        }}
      >
        <TrendingUp size={26} color={colors.onAccent} />
      </View>
    </View>
  );
}
