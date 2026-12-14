import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#00235C' },
        headerTintColor: '#FFFFFF',
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen
        name="activites/[id]"
        options={{ title: "Détail de l'activité" }}
      />
    </Stack>
  );
}