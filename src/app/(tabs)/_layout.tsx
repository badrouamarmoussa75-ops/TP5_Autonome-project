import { Tabs } from 'expo-router';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#00235C',
        headerStyle: { backgroundColor: '#00235C' },
        headerTintColor: '#FFF',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: 'Accueil', tabBarLabel: 'Accueil' }}
      />
      <Tabs.Screen
        name="activites"
        options={{ title: 'Programme', tabBarLabel: 'Activités' }}
      />
      <Tabs.Screen
        name="infos"
        options={{ title: 'Informations', tabBarLabel: 'Infos' }}
      />
    </Tabs>
  );
}