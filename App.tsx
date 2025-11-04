import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { ConvexProvider, ConvexReactClient } from 'convex/react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import TodoScreen from './src/screens/TodoScreen';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

// Make sure you have EXPO_PUBLIC_CONVEX_URL in your .env file
const convex = new ConvexReactClient(process.env.EXPO_PUBLIC_CONVEX_URL!, {
  unsavedChangesWarning: false,
});

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ConvexProvider client={convex}>
        <SafeAreaProvider>
          <TodoScreen />
          <StatusBar style="auto" />
        </SafeAreaProvider>
      </ConvexProvider>
    </GestureHandlerRootView>
  );
}