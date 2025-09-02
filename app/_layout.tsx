// app/_layout.tsx

import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    // This Stack component will manage our screens
    <Stack>
      {/* Each screen is defined here */}
      <Stack.Screen name="index" options={{ title: 'Login' }} />
      <Stack.Screen name="home" options={{ title: 'Home' }} />
    </Stack>
  );
}