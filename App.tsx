import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/context/AuthContext';
import { ProgramProvider } from './src/context/ProgramContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <ProgramProvider>
          <AppNavigator />
        </ProgramProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}