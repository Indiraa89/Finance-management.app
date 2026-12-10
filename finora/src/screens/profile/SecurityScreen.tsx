import React, { useState } from 'react';
import { Alert, View } from 'react-native';
import { Fingerprint, KeyRound, LogOut, ShieldCheck } from 'lucide-react-native';
import AppText from '../../components/AppText';
import Button from '../../components/Button';
import Card from '../../components/Card';
import Header from '../../components/Header';
import Input from '../../components/Input';
import { Banner, MenuRow, ToggleRow } from '../../components/Rows';
import Screen from '../../components/Screen';
import { validatePassword } from '../../services/authService';
import { authenticate, biometricStatus } from '../../services/biometricService';
import { useApp } from '../../context/AppContext';
import { goSuccess, useNav } from '../../navigation/NavTypes';

export default function SecurityScreen() {
  const nav = useNav();
  const { colors, settings, updateSettings, changePassword, logout } = useApp();
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const errors = {
    current: current.length === 0 ? 'Enter your current password' : null,
    next: validatePassword(next),
    confirm: confirm !== next ? 'Passwords do not match' : null,
  };

  const savePassword = async () => {
    setSubmitted(true);
    setServerError(null);
    if (errors.current || errors.next || errors.confirm) return;
    const err = await changePassword(current, next);
    if (err) setServerError(err);
    else goSuccess(nav, 'Password changed', 'Use your new password the next time you log in.');
  };

  const toggleBio = async (v: boolean) => {
    if (!v) {
      updateSettings({ biometrics: false });
      return;
    }
    const st = await biometricStatus();
    if (!st.ok) {
      Alert.alert('Biometrics unavailable', st.reason ?? 'Not supported on this device.');
      return;
    }
    if (await authenticate('Confirm to enable biometric unlock')) updateSettings({ biometrics: true });
  };

  const doLogout = () =>
    Alert.alert('Log out?', 'You will need to log in again.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Log out', style: 'destructive',
        onPress: async () => {
          await logout();
          nav.reset({ index: 0, routes: [{ name: 'Login' }] });
        },
      },
    ]);

  return (
    <Screen header={<Header title="Security" />}>
      <Card style={{ paddingVertical: 2 }}>
        <MenuRow icon={KeyRound} label="Change Password" onPress={() => setOpen(!open)} />
        {open ? (
          <View style={{ paddingTop: 14 }}>
            <Input label="Current Password" value={current} onChangeText={setCurrent} secure error={submitted ? errors.current : null} />
            <Input label="New Password" value={next} onChangeText={setNext} secure error={submitted ? errors.next : null} />
            <Input label="Confirm New Password" value={confirm} onChangeText={setConfirm} secure error={submitted ? errors.confirm : null} />
            {serverError ? <AppText variant="caption" color={colors.danger} style={{ marginBottom: 10 }}>{serverError}</AppText> : null}
            <Button title="Update Password" variant="accent" onPress={savePassword} style={{ marginBottom: 12 }} />
          </View>
        ) : null}
        <ToggleRow
          icon={Fingerprint}
          label="Biometric unlock"
          value={settings.biometrics}
          onChange={toggleBio}
          hint="Asks for your fingerprint / face when the app starts with a saved session. Needs an enrolled fingerprint on the device or emulator."
        />
        <MenuRow
          icon={ShieldCheck}
          label="Two-Factor Authentication"
          value="Not available"
          last
          onPress={() => Alert.alert('Not available in demo', 'Two-factor authentication needs a real server to send codes, so it is not implemented in this offline demo.')}
        />
      </Card>
      <View style={{ height: 16 }} />
      <Banner text="Passwords in this demo are stored locally on the device without encryption. Do not use a real password." />
      <Button title="Log out" variant="danger" icon={<LogOut size={18} color={colors.danger} />} onPress={doLogout} />
    </Screen>
  );
}
