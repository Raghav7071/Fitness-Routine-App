import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import { AuthProvider } from './src/context/AuthContext';
import { WorkoutProvider } from './src/context/WorkoutContext';
import { ThemeProvider } from './src/context/ThemeContext';

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <WorkoutProvider>
          <SafeAreaProvider>
            <AppNavigator />
          </SafeAreaProvider>
        </WorkoutProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}
