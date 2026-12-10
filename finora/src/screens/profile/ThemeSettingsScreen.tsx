import React from 'react';
import { View } from 'react-native';
import { Moon, Sun } from 'lucide-react-native';
import AppText from '../../components/AppText';
import Header from '../../components/Header';
import OptionRow from '../../components/OptionRow';
import Screen from '../../components/Screen';
import { useApp } from '../../context/AppContext';
import { darkColors, lightColors } from '../../theme/colors';

export default function ThemeSettingsScreen() {
  const { settings, updateSettings } = useApp();
  const Preview = ({ p, Icon, label }: { p: typeof lightColors; Icon: typeof Sun; label: string }) => (
    <View style={{ flex: 1, backgroundColor: p.bg, borderRadius: 16, padding: 12, borderWidth: 1, borderColor: p.border }}>
      <View style={{ backgroundColor: p.primary, borderRadius: 10, height: 34, marginBottom: 8, alignItems: 'center', justifyContent: 'center' }}>
        <Icon size={16} color="#fff" />
      </View>
      <View style={{ backgroundColor: p.card, borderRadius: 10, height: 26, marginBottom: 6 }} />
      <View style={{ backgroundColor: p.accent, borderRadius: 10, height: 12, width: '60%' }} />
      <AppText variant="caption" color={p.text} style={{ marginTop: 8, fontWeight: '700' }}>{label}</AppText>
    </View>
  );
  return (
    <Screen header={<Header title="Theme" />}>
      <View style={{ flexDirection: 'row', gap: 12, marginBottom: 20 }}>
        <Preview p={lightColors} Icon={Sun} label="Light" />
        <Preview p={darkColors} Icon={Moon} label="Dark" />
      </View>
      <OptionRow label="Light" sub="Bright cards on a soft background" selected={settings.theme === 'light'} onPress={() => updateSettings({ theme: 'light' })} />
      <OptionRow label="Dark" sub="Easier on the eyes at night" selected={settings.theme === 'dark'} onPress={() => updateSettings({ theme: 'dark' })} />
    </Screen>
  );
}
