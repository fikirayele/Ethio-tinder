import { Tabs } from 'expo-router';
import React from 'react';
import { Platform } from 'react-native';

import { HapticTab } from '@/components/HapticTab';
import { IconSymbol } from '@/components/ui/IconSymbol';
import TabBarBackground from '@/components/ui/TabBarBackground';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
      tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
      headerShown: false,
      tabBarButton: HapticTab,
      tabBarBackground: TabBarBackground,
     tabBarStyle: {
  backgroundColor: 'black', // Or any color you like
  position: 'relative',
  borderTopWidth: 0,
  elevation: 0,
},
      }}
    >
      <Tabs.Screen
      name="swipe"
      options={{
        title: 'Swipe',
        tabBarIcon: ({ color }) => <IconSymbol size={28} name="heart.fill" color={color} />,
      }}
      />
      <Tabs.Screen
      name="chats"
      options={{
        title: 'Chats',
        tabBarIcon: ({ color }) => <IconSymbol size={28} name="chatsbubble.fill" color={color} />,
      }}
      />
      <Tabs.Screen
      name="notifications"
      options={{
        title: 'Notifications',
        tabBarIcon: ({ color }) => <IconSymbol size={28} name="bell.fill" color={color} />,
      }}
      />
      <Tabs.Screen
      name="profile"
      options={{
        title: 'Profile',
        tabBarIcon: ({ color }) => <IconSymbol size={28} name="person.fill" color={color} />,
      }}
      />
    </Tabs>
  );
}
