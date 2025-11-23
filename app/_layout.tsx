import React from 'react';
import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { ARProvider } from '@/contexts/ARContext';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ARProvider>
        <StatusBar style="light" />
        <Stack
          screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
        >
          <Stack.Screen name="index" />
          <Stack.Screen name="ar" />
        </Stack>
      </ARProvider>
    </GestureHandlerRootView>
  );
}
