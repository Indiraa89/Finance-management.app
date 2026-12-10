import React from 'react';
import { Pressable, Switch, View } from 'react-native';
import { ChevronRight, LucideIcon } from 'lucide-react-native';
import { useApp } from '../context/AppContext';
import AppText from './AppText';

export function SectionTitle({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  const { colors } = useApp();
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 24, marginBottom: 12 }}>
      <AppText variant="h3">{title}</AppText>
      {action ? (
        <Pressable onPress={onAction} hitSlop={8}>
          <AppText variant="label" color={colors.tint}>{action}</AppText>
        </Pressable>
      ) : null}
    </View>
  );
}

interface RowProps {
  icon: LucideIcon;
  label: string;
  value?: string;
  onPress?: () => void;
  color?: string;
  last?: boolean;
  right?: React.ReactNode;
}

export function MenuRow({ icon: Icon, label, value, onPress, color, last, right }: RowProps) {
  const { colors } = useApp();
  const tint = color ?? colors.tint;
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      style={({ pressed }) => ({
        flexDirection: 'row', alignItems: 'center', paddingVertical: 14, opacity: pressed ? 0.7 : 1,
        borderBottomWidth: last ? 0 : 1, borderBottomColor: colors.border,
      })}
    >
      <View style={{ width: 38, height: 38, borderRadius: 12, backgroundColor: colors.tintBg, alignItems: 'center', justifyContent: 'center', marginRight: 14 }}>
        <Icon size={19} color={tint} />
      </View>
      <AppText variant="bodyBold" style={{ flex: 1 }} color={color}>{label}</AppText>
      {value ? <AppText variant="caption" muted style={{ marginRight: 6 }}>{value}</AppText> : null}
      {right ?? (onPress ? <ChevronRight size={18} color={colors.sub} /> : null)}
    </Pressable>
  );
}

export function ToggleRow({
  icon, label, value, onChange, hint, last,
}: { icon: LucideIcon; label: string; value: boolean; onChange: (v: boolean) => void; hint?: string; last?: boolean }) {
  const { colors } = useApp();
  return (
    <View>
      <MenuRow
        icon={icon}
        label={label}
        last={last && !hint}
        right={
          <Switch
            value={value}
            onValueChange={onChange}
            trackColor={{ false: colors.track, true: colors.accent }}
            thumbColor="#FFFFFF"
          />
        }
      />
      {hint ? (
        <AppText variant="caption" muted style={{ paddingBottom: 12, borderBottomWidth: last ? 0 : 1, borderBottomColor: colors.border }}>
          {hint}
        </AppText>
      ) : null}
    </View>
  );
}

export function Banner({ text, tone = 'info' }: { text: string; tone?: 'info' | 'error' | 'success' }) {
  const { colors } = useApp();
  const c = tone === 'error' ? colors.danger : tone === 'success' ? colors.accent : colors.tint;
  return (
    <View style={{ backgroundColor: colors.tintBg, borderLeftWidth: 4, borderLeftColor: c, borderRadius: 12, padding: 12, marginBottom: 16 }}>
      <AppText variant="caption" style={{ lineHeight: 18 }}>{text}</AppText>
    </View>
  );
}

export function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <View style={{ alignItems: 'center', paddingVertical: 40 }}>
      <AppText variant="h3" center>{title}</AppText>
      <AppText variant="body" muted center style={{ marginTop: 6 }}>{text}</AppText>
    </View>
  );
}

export function Checkbox({ checked, onChange, children }: { checked: boolean; onChange: (v: boolean) => void; children: React.ReactNode }) {
  const { colors } = useApp();
  return (
    <Pressable onPress={() => onChange(!checked)} style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
      <View
        style={{
          width: 22, height: 22, borderRadius: 7, borderWidth: 2, marginRight: 10, alignItems: 'center', justifyContent: 'center',
          borderColor: checked ? colors.accent : colors.border, backgroundColor: checked ? colors.accent : 'transparent',
        }}
      >
        {checked ? <AppText variant="caption" color={colors.onAccent} style={{ fontWeight: '900', fontSize: 13 }}>✓</AppText> : null}
      </View>
      <View style={{ flex: 1 }}>{children}</View>
    </Pressable>
  );
}
