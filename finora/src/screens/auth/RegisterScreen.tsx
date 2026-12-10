import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Lock, Mail, User } from 'lucide-react-native';
import AppText from '../../components/AppText';
import Button from '../../components/Button';
import Header from '../../components/Header';
import Input from '../../components/Input';
import { Checkbox } from '../../components/Rows';
import Screen from '../../components/Screen';
import { isValidEmail, validatePassword } from '../../services/authService';
import { useApp } from '../../context/AppContext';
import { goSuccess, useNav } from '../../navigation/NavTypes';

export default function RegisterScreen() {
  const nav = useNav();
  const { colors, register } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [agree, setAgree] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const errors = {
    name: name.trim().length < 2 ? 'Enter your full name' : null,
    email: !isValidEmail(email) ? 'Enter a valid email address' : null,
    password: validatePassword(password),
    confirm: confirm !== password ? 'Passwords do not match' : null,
    agree: !agree ? 'Please accept the Terms & Conditions' : null,
  };
  const show = (k: keyof typeof errors) => (submitted ? errors[k] : null);

  const submit = async () => {
    setSubmitted(true);
    setServerError(null);
    if (Object.values(errors).some(Boolean)) return;
    setBusy(true);
    const err = await register(name, email, password);
    setBusy(false);
    if (err) setServerError(err);
    else goSuccess(nav, 'Account created', 'Your account is ready. Welcome to Finora!');
  };

  return (
    <Screen header={<Header title="Create Account" />}>
      <AppText variant="h2">Let's get started</AppText>
      <AppText variant="body" muted style={{ marginTop: 4, marginBottom: 22 }}>
        Create a demo account stored only on this device.
      </AppText>
      <Input label="Full Name" icon={User} value={name} onChangeText={setName} placeholder="Alex Morgan" autoCapitalize="words" error={show('name')} />
      <Input label="Email Address" icon={Mail} value={email} onChangeText={setEmail} placeholder="you@example.com" keyboardType="email-address" error={show('email')} />
      <Input label="Password" icon={Lock} value={password} onChangeText={setPassword} placeholder="Min 8 chars, letters + digit" secure error={show('password')} />
      <Input label="Confirm Password" icon={Lock} value={confirm} onChangeText={setConfirm} placeholder="Repeat password" secure error={show('confirm')} />
      <Checkbox checked={agree} onChange={setAgree}>
        <AppText variant="caption">
          I agree to the{' '}
          <AppText variant="caption" color={colors.tint} style={{ fontWeight: '700' }} onPress={() => nav.navigate('Help')}>
            Terms & Conditions
          </AppText>
        </AppText>
      </Checkbox>
      {show('agree') ? <AppText variant="caption" color={colors.danger} style={{ marginTop: 6 }}>{errors.agree}</AppText> : null}
      {serverError ? <AppText variant="caption" color={colors.danger} style={{ marginTop: 12 }}>{serverError}</AppText> : null}
      <Button title="Create Account" variant="accent" onPress={submit} loading={busy} style={{ marginTop: 24 }} />
      <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 20 }}>
        <AppText variant="body" muted>Already have an account? </AppText>
        <Pressable onPress={() => nav.navigate('Login')} hitSlop={8}>
          <AppText variant="bodyBold" color={colors.tint}>Log In</AppText>
        </Pressable>
      </View>
    </Screen>
  );
}
