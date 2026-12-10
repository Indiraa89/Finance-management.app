import React from 'react';
import { Pressable, View } from 'react-native';
import { Check } from 'lucide-react-native';
import AppText from './AppText';
import { useApp } from '../context/AppContext';

export default function OptionRow({ label, sub, selected, onPress }: { label: string; sub?: string; selected: boolean; onPress: () => void }) {
  const { colors } = useApp();
  return (
    <Pressable
      onPress={onPress}
      style={{
        flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 18, marginBottom: 10,
        backgroundColor: colors.card, borderWidth: 2, borderColor: selected ? colors.accent : colors.border,
      }}
    >
      <View style={{ flex: 1 }}>
        <AppText variant="bodyBold">{label}</AppText>
        {sub ? <AppText variant="caption" muted style={{ marginTop: 2 }}>{sub}</AppText> : null}
      </View>
      {selected ? (
        <View style={{ width: 26, height: 26, borderRadius: 13, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' }}>
          <Check size={16} color={colors.onAccent} strokeWidth={3} />
        </View>
      ) : null}
    </Pressable>
  );
}
