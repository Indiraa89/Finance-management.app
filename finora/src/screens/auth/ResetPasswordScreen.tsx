import React, { useState } from 'react';
import { Lock } from 'lucide-react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import AppText from '../../components/AppText';
import Button from '../../components/Button';
import Header from '../../components/Header';
import Input from '../../components/Input';
import Screen from '../../components/Screen';
import { completeReset, validatePassword } from '../../services/authService';
import { useApp } from '../../context/AppContext';
import { RootStackParamList, useNav } from '../../navigation/NavTypes';

export default function ResetPasswordScreen() {
  const nav = useNav();
  const { params } = useRoute<RouteProp<RootStackParamList, 'ResetPassword'>>();
  const { colors } = useApp();
  const [pass, setPass] = useState('');
  const [confirm, setConfirm] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const passErr = validatePassword(pass);
  const confirmErr = confirm !== pass ? 'Passwords do not match' : null;

  const save = async () => {
    setSubmitted(true);
    if (passErr || confirmErr) return;
    setBusy(true);
    const err = await completeReset(params.email, pass);
    setBusy(false);
    if (err) {
      setServerError(err);
      return;
    }
    nav.reset({
      index: 1,
      routes: [
        { name: 'Login' },
        { name: 'Success', params: { title: 'Password updated', message: 'Your password was changed. You can now log in with the new one.', toLogin: true } },
      ],
    });
  };

  return (
    <Screen header={<Header title="Reset Password" />}>
      <AppText variant="h2">Create a new password</AppText>
      <AppText variant="body" muted style={{ marginTop: 4, marginBottom: 22 }}>Use at least 8 characters with letters and a digit.</AppText>
      <Input label="New Password" icon={Lock} value={pass} onChangeText={setPass} secure placeholder="New password" error={submitted ? passErr : null} />
      <Input label="Confirm New Password" icon={Lock} value={confirm} onChangeText={setConfirm} secure placeholder="Repeat new password" error={submitted ? confirmErr : null} />
      {serverError ? <AppText variant="caption" color={colors.danger} style={{ marginBottom: 12 }}>{serverError}</AppText> : null}
      <Button title="Save New Password" variant="accent" onPress={save} loading={busy} />
    </Screen>
  );
}
