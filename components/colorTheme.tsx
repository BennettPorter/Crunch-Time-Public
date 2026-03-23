import { MD3LightTheme } from 'react-native-paper';

export const umlTheme = {
  ...MD3LightTheme,

  roundness: 6,

  colors: {
    ...MD3LightTheme.colors,

    primary: '#003DA5',
    onPrimary: '#FFFFFF',

    secondary: '#4F8FEA',
    onSecondary: '#FFFFFF',

    tertiary: '#FDB913',
    onTertiary: '#000000',

    background: '#FFFFFF',
    onBackground: '#0B1F3A',

    surface: '#FFFFFF',
    onSurface: '#0B1F3A',

    surfaceVariant: '#E6ECF5',
    onSurfaceVariant: '#5A6B85',

    outline: '#C5CFDB',

    error: '#B00020',
    onError: '#FFFFFF',
  },
};