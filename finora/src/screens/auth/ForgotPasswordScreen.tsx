import React, { useState } from 'react';
import { Mail } from 'lucide-react-native';
import AppText from '../../components/AppText';
import Button from '../../components/Button';
import Header from '../../components/Header';
import Input from '../../components/Input';
import { Banner } from '../../components/Rows';
import Screen from '../../components/Screen';
import { isValidEmail, requestReset } from '../../services/authService';
import { useNav } from '../../navigation/NavTypes';

export default function ForgotPasswordScreen() {
  const nav = useNav();
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  const send = async () => {
    if (!isValidEmail(email)) {
      setError('Enter a valid email address');
      return;
    }
    setBusy(true);
    const err = await requestReset(email);
    setBusy(false);
    if (err) {
      setError(err);
      setSent(false);
    } else {
      setError(null);
      setSent(true);
    }
  };

  return (
    <Screen header={<Header title="Forgot Password" />}>
      <AppText variant="h2">Reset your password</AppText>
      <AppText variant="body" muted style={{ marginTop: 4, marginBottom: 22 }}>
        Enter the email of your account and we will prepare a verification code.
      </AppText>
      <Input label="Email" icon={Mail} value={email} onChangeText={(t) => { setEmail(t); setSent(false); }} placeholder="you@example.com" keyboardType="email-address" error={error} />
      {sent ? (
        <Banner
          tone="success"
          text="Reset instructions prepared. Demo mode: no real email is sent — the 6-digit code will be shown on the next screen."
        />
      ) : null}
      {sent ? (
        <Button title="Continue" variant="accent" onPress={() => nav.navigate('VerifyCode', { email: email.trim() })} />
      ) : (
        <Button title="Send Reset Link" variant="accent" onPress={send} loading={busy} />
      )}
    </Screen>
  );
}
