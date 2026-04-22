import AuthGate from '@/components/authGate';
import * as React from 'react';
import { en, registerTranslation } from 'react-native-paper-dates';
export default function RootLayout() {
  registerTranslation('en', en);
  return <AuthGate />;
}