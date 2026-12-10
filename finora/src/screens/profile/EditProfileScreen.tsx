import React, { useState } from 'react';
import { Alert, Image, Pressable, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Camera, Mail, User } from 'lucide-react-native';
import AppText from '../../components/AppText';
import Button from '../../components/Button';
import Header from '../../components/Header';
import Input from '../../components/Input';
import Screen from '../../components/Screen';
import { isValidEmail } from '../../services/authService';
import { useApp } from '../../context/AppContext';
import { goSuccess, useNav } from '../../navigation/NavTypes';

export default function EditProfileScreen() {
  const nav = useNav();
  const { colors, user, updateProfile } = useApp();
  const [name, setName] = useState(user?.name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [photo, setPhoto] = useState<string | undefined>(user?.photo);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const errors = {
    name: name.trim().length < 2 ? 'Enter your full name' : null,
    email: !isValidEmail(email) ? 'Enter a valid email address' : null,
  };

  const pick = async () => {
    try {
      const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: true, aspect: [1, 1], quality: 0.6 });
      if (!res.canceled && res.assets && res.assets[0]) setPhoto(res.assets[0].uri);
    } catch {
      Alert.alert('Photo unavailable', 'Could not open the gallery. On the emulator, add a photo to the gallery first (drag an image onto the emulator window).');
    }
  };

  const save = async () => {
    setSubmitted(true);
    setServerError(null);
    if (errors.name || errors.email) return;
    setBusy(true);
    const err = await updateProfile({ name, email, photo });
    setBusy(false);
    if (err) setServerError(err);
    else goSuccess(nav, 'Profile updated', 'Your changes were saved.');
  };

  const initials = name.split(' ').filter(Boolean).slice(0, 2).map((p) => p.charAt(0).toUpperCase()).join('') || '?';

  return (
    <Screen header={<Header title="Edit Profile" />} footer={<Button title="Save Changes" variant="accent" onPress={save} loading={busy} />}>
      <View style={{ alignItems: 'center', marginBottom: 24 }}>
        <Pressable onPress={pick}>
          {photo ? (
            <Image source={{ uri: photo }} style={{ width: 104, height: 104, borderRadius: 52 }} />
          ) : (
            <View style={{ width: 104, height: 104, borderRadius: 52, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' }}>
              <AppText color={colors.onAccent} style={{ fontSize: 38, fontWeight: '800' }}>{initials}</AppText>
            </View>
          )}
          <View style={{ position: 'absolute', right: 0, bottom: 0, width: 36, height: 36, borderRadius: 18, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: colors.bg }}>
            <Camera size={17} color={colors.onPrimary} />
          </View>
        </Pressable>
        <View style={{ flexDirection: 'row', marginTop: 12 }}>
          <Pressable onPress={pick} hitSlop={8} style={{ marginRight: 20 }}>
            <AppText variant="label" color={colors.tint}>Change photo</AppText>
          </Pressable>
          {photo ? (
            <Pressable onPress={() => setPhoto(undefined)} hitSlop={8}>
              <AppText variant="label" color={colors.danger}>Remove</AppText>
            </Pressable>
          ) : null}
        </View>
      </View>
      <Input label="Full Name" icon={User} value={name} onChangeText={setName} autoCapitalize="words" error={submitted ? errors.name : null} />
      <Input label="Email" icon={Mail} value={email} onChangeText={setEmail} keyboardType="email-address" error={submitted ? errors.email : null} />
      {serverError ? <AppText variant="caption" color={colors.danger}>{serverError}</AppText> : null}
    </Screen>
  );
}
