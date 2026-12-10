import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Lock, Mail } from 'lucide-react-native';
import AppText from '../../components/AppText';
import Button from '../../components/Button';
import Header from '../../components/Header';
import Input from '../../components/Input';
import { Banner, Checkbox } from '../../components/Rows';
import Screen from '../../components/Screen';
import { DEMO_ACCOUNT, isValidEmail } from '../../services/authService';
import { useApp } from '../../context/AppContext';
import { goMain, useNav } from '../../navigation/NavTypes';

export default function LoginScreen() {
  const nav = useNav();
  const { colors, login } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const emailErr = !isValidEmail(email) ? 'Enter a valid email address' : null;
  const passErr = password.length === 0 ? 'Enter your password' : null;

  const submit = async () => {
    setSubmitted(true);
    setServerError(null);
    if (emailErr || passErr) return;
    setBusy(true);
    const err = await login(email, password, remember);
    setBusy(false);
    if (err) setServerError(err);
    else goMain(nav);
  };

  return (
    <Screen header={<Header title="Log In" showBack={nav.canGoBack()} />}>
      <AppText variant="h2">Welcome back</AppText>
      <AppText variant="body" muted style={{ marginTop: 4, marginBottom: 20 }}>Log in to continue managing your money.</AppText>
      <Banner
        text={`Demo mode: use ${DEMO_ACCOUNT.email} / ${DEMO_ACCOUNT.password} or create your own account. Everything stays on this device.`}
      />
      <Button
        title="Fill demo credentials"
        variant="outline"
        onPress={() => { setEmail(DEMO_ACCOUNT.email); setPassword(DEMO_ACCOUNT.password); }}
        style={{ height: 44, marginBottom: 20 }}
      />
      <Input label="Email" icon={Mail} value={email} onChangeText={setEmail} placeholder="you@example.com" keyboardType="email-address" error={submitted ? emailErr : null} />
      <Input label="Password" icon={Lock} value={password} onChangeText={setPassword} placeholder="Your password" secure error={submitted ? passErr : null} />
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Checkbox checked={remember} onChange={setRemember}>
          <AppText variant="caption">Remember me</AppText>
        </Checkbox>
        <Pressable onPress={() => nav.navigate('ForgotPassword')} hitSlop={8}>
          <AppText variant="label" color={colors.tint}>Forgot Password?</AppText>
        </Pressable>
      </View>
      {serverError ? <AppText variant="caption" color={colors.danger} style={{ marginTop: 12 }}>{serverError}</AppText> : null}
      <Button title="Login" variant="accent" onPress={submit} loading={busy} style={{ marginTop: 24 }} />
      <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 20 }}>
        <AppText variant="body" muted>New here? </AppText>
        <Pressable onPress={() => nav.navigate('Register')} hitSlop={8}>
          <AppText variant="bodyBold" color={colors.tint}>Create account</AppText>
        </Pressable>
      </View>
    </Screen>
  );
}
