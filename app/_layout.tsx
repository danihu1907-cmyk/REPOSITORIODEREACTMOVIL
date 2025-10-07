import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="addresses" options={{ title: 'Direcciones de envío' }} />
        <Stack.Screen name="addAddress" options={{ title: 'Agregar dirección de envío' }} />
        <Stack.Screen
          name="success"
          options={{
            headerShown: false,
          }}
        />

      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
