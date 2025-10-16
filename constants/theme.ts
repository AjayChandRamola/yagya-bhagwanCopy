import { DarkTheme, DefaultTheme } from '@react-navigation/native';
import { MD3DarkTheme, MD3LightTheme } from 'react-native-paper';

// Custom colors for Yagya Bhagwan app
const lightColors = {
  primary: '#FF6B35', // Saffron orange
  primaryContainer: '#FFE4D6',
  secondary: '#8B4513', // Saddle brown
  secondaryContainer: '#F5E6D3',
  tertiary: '#DAA520', // Goldenrod
  tertiaryContainer: '#F5F0E8',
  surface: '#FFFFFF',
  surfaceVariant: '#F5F5F5',
  background: '#FAFAFA',
  error: '#B3261E',
  errorContainer: '#F9DEDC',
  onPrimary: '#FFFFFF',
  onPrimaryContainer: '#2D1600',
  onSecondary: '#FFFFFF',
  onSecondaryContainer: '#2D1600',
  onTertiary: '#000000',
  onTertiaryContainer: '#2D1600',
  onSurface: '#1C1B1F',
  onSurfaceVariant: '#49454F',
  onBackground: '#1C1B1F',
  onError: '#FFFFFF',
  onErrorContainer: '#410E0B',
  outline: '#79747E',
  outlineVariant: '#CAC4D0',
  shadow: '#000000',
  scrim: '#000000',
  inverseSurface: '#313033',
  inverseOnSurface: '#F4EFF4',
  inversePrimary: '#FFB59C',
  elevation: {
    level0: 'transparent',
    level1: '#F7F2FA',
    level2: '#F1ECF4',
    level3: '#EBE6EE',
    level4: '#E9E4EC',
    level5: '#E6E1E9',
  },
};

const darkColors = {
  primary: '#FFB59C',
  primaryContainer: '#CC4A1A',
  secondary: '#D7C2A0',
  secondaryContainer: '#6B3D00',
  tertiary: '#E6C547',
  tertiaryContainer: '#8B6F00',
  surface: '#1C1B1F',
  surfaceVariant: '#49454F',
  background: '#121212',
  error: '#F2B8B5',
  errorContainer: '#8C1D18',
  onPrimary: '#2D1600',
  onPrimaryContainer: '#FFB59C',
  onSecondary: '#2D1600',
  onSecondaryContainer: '#D7C2A0',
  onTertiary: '#2D1600',
  onTertiaryContainer: '#E6C547',
  onSurface: '#E6E1E5',
  onSurfaceVariant: '#CAC4D0',
  onBackground: '#E6E1E5',
  onError: '#601410',
  onErrorContainer: '#F2B8B5',
  outline: '#938F99',
  outlineVariant: '#49454F',
  shadow: '#000000',
  scrim: '#000000',
  inverseSurface: '#E6E1E5',
  inverseOnSurface: '#313033',
  inversePrimary: '#FF6B35',
  elevation: {
    level0: 'transparent',
    level1: '#2C2B2F',
    level2: '#36343A',
    level3: '#403E44',
    level4: '#4A484E',
    level5: '#545258',
  },
};

export const theme = {
  ...MD3LightTheme,
  colors: lightColors,
  fonts: {
    ...MD3LightTheme.fonts,
    default: {
      fontFamily: 'Mukta_400Regular',
      fontWeight: '400' as const,
    },
    medium: {
      fontFamily: 'Mukta_600SemiBold',
      fontWeight: '600' as const,
    },
    bold: {
      fontFamily: 'Mukta_700Bold',
      fontWeight: '700' as const,
    },
    devanagari: {
      fontFamily: 'NotoSansDevanagari_400Regular',
      fontWeight: '400' as const,
    },
    devanagariBold: {
      fontFamily: 'NotoSansDevanagari_700Bold',
      fontWeight: '700' as const,
    },
  },
  roundness: 12,
};

export const darkTheme = {
  ...MD3DarkTheme,
  colors: darkColors,
  fonts: {
    ...MD3DarkTheme.fonts,
    default: {
      fontFamily: 'Mukta_400Regular',
      fontWeight: '400' as const,
    },
    medium: {
      fontFamily: 'Mukta_600SemiBold',
      fontWeight: '600' as const,
    },
    bold: {
      fontFamily: 'Mukta_700Bold',
      fontWeight: '700' as const,
    },
    devanagari: {
      fontFamily: 'NotoSansDevanagari_400Regular',
      fontWeight: '400' as const,
    },
    devanagariBold: {
      fontFamily: 'NotoSansDevanagari_700Bold',
      fontWeight: '700' as const,
    },
  },
  roundness: 12,
};

export const navigationTheme = {
  light: {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      primary: lightColors.primary,
      background: lightColors.background,
      card: lightColors.surface,
      text: lightColors.onSurface,
      border: lightColors.outline,
      notification: lightColors.error,
    },
  },
  dark: {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      primary: darkColors.primary,
      background: darkColors.background,
      card: darkColors.surface,
      text: darkColors.onSurface,
      border: darkColors.outline,
      notification: darkColors.error,
    },
  },
};