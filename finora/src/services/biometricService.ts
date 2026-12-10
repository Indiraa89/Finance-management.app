import * as LocalAuthentication from 'expo-local-authentication';

export async function biometricStatus(): Promise<{ ok: boolean; reason?: string }> {
  try {
    const hw = await LocalAuthentication.hasHardwareAsync();
    if (!hw) return { ok: false, reason: 'This device has no biometric hardware.' };
    const enrolled = await LocalAuthentication.isEnrolledAsync();
    if (!enrolled) {
      return { ok: false, reason: 'No fingerprint / face is enrolled. Add one in the device Settings first.' };
    }
    return { ok: true };
  } catch {
    return { ok: false, reason: 'Biometrics are not available.' };
  }
}

export async function authenticate(prompt: string): Promise<boolean> {
  try {
    const res = await LocalAuthentication.authenticateAsync({ promptMessage: prompt });
    return res.success;
  } catch {
    return false;
  }
}
