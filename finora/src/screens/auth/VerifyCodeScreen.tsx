import React, { useEffect, useRef, useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import AppText from '../../components/AppText';
import Button from '../../components/Button';
import Header from '../../components/Header';
import { Banner } from '../../components/Rows';
import Screen from '../../components/Screen';
import { getDemoCode, resendCode, verifyCode } from '../../services/authService';
import { useApp } from '../../context/AppContext';
import { RootStackParamList, useNav } from '../../navigation/NavTypes';

export default function VerifyCodeScreen() {
  const nav = useNav();
  const { params } = useRoute<RouteProp<RootStackParamList, 'VerifyCode'>>();
  const { colors } = useApp();
  const [digits, setDigits] = useState<string[]>(['', '', '', '', '', '']);
  const refs = useRef<(React.ComponentRef<typeof TextInput> | null)[]>([]);
  const [seconds, setSeconds] = useState(30);
  const [demoCode, setDemoCode] = useState(getDemoCode());
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (seconds <= 0) return undefined;
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds]);

  const onChange = (i: number, text: string) => {
    setError(null);
    const clean = text.replace(/\D/g, '');
    const next = [...digits];
    if (!clean) {
      next[i] = '';
      setDigits(next);
      return;
    }
    if (clean.length > 1) {
      clean.slice(0, 6 - i).split('').forEach((ch, k) => { next[i + k] = ch; });
      setDigits(next);
      refs.current[Math.min(5, i + clean.length)]?.focus();
      return;
    }
    next[i] = clean;
    setDigits(next);
    if (i < 5) refs.current[i + 1]?.focus();
  };

  const onKey = (i: number, key: string) => {
    if (key === 'Backspace' && !digits[i] && i > 0) {
      const next = [...digits];
      next[i - 1] = '';
      setDigits(next);
      refs.current[i - 1]?.focus();
    }
  };

  const resend = () => {
    resendCode();
    setDemoCode(getDemoCode());
    setDigits(['', '', '', '', '', '']);
    setSeconds(30);
    setError(null);
    refs.current[0]?.focus();
  };

  const verify = () => {
    const code = digits.join('');
    if (code.length < 6) {
      setError('Enter the full 6-digit code');
      return;
    }
    if (verifyCode(code)) nav.navigate('ResetPassword', { email: params.email });
    else setError('Incorrect code. Please try again.');
  };

  return (
    <Screen header={<Header title="Verification" />}>
      <AppText variant="h2">Enter the code</AppText>
      <AppText variant="body" muted style={{ marginTop: 4, marginBottom: 18 }}>
        We prepared a 6-digit code for {params.email}.
      </AppText>
      <Banner text={`Demo mode: no real email or SMS is sent. Your code is ${demoCode}.`} />
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 12 }}>
        {digits.map((d, i) => (
          <TextInput
            key={i}
            ref={(r) => { refs.current[i] = r; }}
            value={d}
            onChangeText={(t) => onChange(i, t)}
            onKeyPress={(e) => onKey(i, e.nativeEvent.key)}
            keyboardType="number-pad"
            maxLength={6}
            selectTextOnFocus
            style={{
              width: 48, height: 58, borderRadius: 14, textAlign: 'center', fontSize: 22, fontWeight: '700',
              color: colors.text, backgroundColor: colors.inputBg, borderWidth: 1.5,
              borderColor: error ? colors.danger : d ? colors.accent : colors.border,
            }}
          />
        ))}
      </View>
      {error ? <AppText variant="caption" color={colors.danger}>{error}</AppText> : null}
      <View style={{ flexDirection: 'row', justifyContent: 'center', marginVertical: 22, alignItems: 'center' }}>
        {seconds > 0 ? (
          <AppText variant="body" muted>Resend code in 0:{String(seconds).padStart(2, '0')}</AppText>
        ) : (
          <Pressable onPress={resend} hitSlop={8}>
            <AppText variant="bodyBold" color={colors.tint}>Resend Code</AppText>
          </Pressable>
        )}
      </View>
      <Button title="Verify" variant="accent" onPress={verify} />
    </Screen>
  );
}
