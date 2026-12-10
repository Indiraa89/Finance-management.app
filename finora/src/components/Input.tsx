import React, { useState } from 'react';
import { KeyboardTypeOptions, Pressable, TextInput, View } from 'react-native';
import { Eye, EyeOff, LucideIcon } from 'lucide-react-native';
import { useApp } from '../context/AppContext';
import AppText from './AppText';

interface Props {
  label?: string;
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  error?: string | null;
  secure?: boolean;
  keyboardType?: KeyboardTypeOptions;
  icon?: LucideIcon;
  multiline?: boolean;
  autoCapitalize?: 'none' | 'sentences' | 'words';
  maxLength?: number;
  prefix?: string;
  editable?: boolean;
}

export default function Input({
  label, value, onChangeText, placeholder, error, secure, keyboardType, icon: Icon, multiline,
  autoCapitalize = 'none', maxLength, prefix, editable = true,
}: Props) {
  const { colors } = useApp();
  const [hidden, setHidden] = useState(true);
  return (
    <View style={{ marginBottom: 16 }}>
      {label ? <AppText variant="label" style={{ marginBottom: 8 }}>{label}</AppText> : null}
      <View
        style={{
          flexDirection: 'row', alignItems: multiline ? 'flex-start' : 'center',
          backgroundColor: colors.inputBg, borderRadius: 14, paddingHorizontal: 14,
          borderWidth: 1.5, borderColor: error ? colors.danger : colors.border,
          minHeight: multiline ? 96 : 52,
        }}
      >
        {Icon ? <Icon size={19} color={colors.sub} style={{ marginRight: 10, marginTop: multiline ? 14 : 0 }} /> : null}
        {prefix ? <AppText variant="bodyBold" muted style={{ marginRight: 4 }}>{prefix}</AppText> : null}
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.sub}
          secureTextEntry={secure && hidden}
          keyboardType={keyboardType}
          multiline={multiline}
          autoCapitalize={autoCapitalize}
          autoCorrect={false}
          maxLength={maxLength}
          editable={editable}
          textAlignVertical={multiline ? 'top' : 'center'}
          style={{ flex: 1, color: colors.text, fontSize: 15.5, paddingVertical: multiline ? 12 : 10 }}
        />
        {secure ? (
          <Pressable onPress={() => setHidden(!hidden)} hitSlop={10}>
            {hidden ? <Eye size={20} color={colors.sub} /> : <EyeOff size={20} color={colors.sub} />}
          </Pressable>
        ) : null}
      </View>
      {error ? <AppText variant="caption" color={colors.danger} style={{ marginTop: 6 }}>{error}</AppText> : null}
    </View>
  );
}
