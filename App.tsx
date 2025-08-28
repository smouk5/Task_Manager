import 'react-native-gesture-handler';
import React from 'react';
import { Provider as PaperProvider, MD3LightTheme } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Navigation from './navigation';
import { TasksProvider } from './store/TasksContext';
import { colors } from './theme/colors';

const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: colors.primary,
    secondary: colors.secondary,
    surface: '#FFFFFF',
    background: '#F7F7FA',
  },
};

export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        <TasksProvider>
          <Navigation />
        </TasksProvider>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
