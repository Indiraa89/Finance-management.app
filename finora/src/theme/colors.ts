export interface Palette {
  bg: string;
  card: string;
  text: string;
  sub: string;
  border: string;
  primary: string;
  onPrimary: string;
  tint: string;
  tintBg: string;
  accent: string;
  onAccent: string;
  danger: string;
  warn: string;
  track: string;
  inputBg: string;
  shadow: string;
}

export const lightColors: Palette = {
  bg: '#F4F5FB',
  card: '#FFFFFF',
  text: '#0F1233',
  sub: '#6B7194',
  border: '#E6E8F2',
  primary: '#2E2A7B',
  onPrimary: '#FFFFFF',
  tint: '#2E2A7B',
  tintBg: '#ECEBFB',
  accent: '#22C55E',
  onAccent: '#052E16',
  danger: '#EF4444',
  warn: '#F59E0B',
  track: '#E9EAF5',
  inputBg: '#FFFFFF',
  shadow: '#1B1B4B',
};

export const darkColors: Palette = {
  bg: '#0C0E22',
  card: '#161933',
  text: '#F3F4FF',
  sub: '#9A9EC4',
  border: '#262A4D',
  primary: '#5B54E8',
  onPrimary: '#FFFFFF',
  tint: '#A9A5FF',
  tintBg: '#23275A',
  accent: '#2EDB6F',
  onAccent: '#052E16',
  danger: '#FF6B6B',
  warn: '#FBBF24',
  track: '#262A4D',
  inputBg: '#1C2040',
  shadow: '#000000',
};
