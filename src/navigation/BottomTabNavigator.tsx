import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons'; // Impor library ikon dari Expo

import SummaryScreen from '../screens/SummaryScreen';
import MeetingsScreen from '../screens/MeetingsScreen';
import ScheduleScreen from '../screens/ScheduleScreen';

const Tab = createBottomTabNavigator();

export default function BottomTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: true,
        // Mengatur konfigurasi ikon secara dinamis
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'help-circle'; // Default icon jika tidak match

          // Tentukan nama ikon berdasarkan nama rute/tab
          if (route.name === 'Ringkasan Matkul') {
            iconName = focused ? 'book' : 'book-outline';
          } else if (route.name === 'Daftar Pertemuan') {
            iconName = focused ? 'list' : 'list-outline';
          } else if (route.name === 'Jadwal Mingguan') {
            iconName = focused ? 'calendar' : 'calendar-outline';
          }

          // Render komponen ikon
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        // Warna saat tab aktif dan tidak aktif
        tabBarActiveTintColor: '#007bff',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen name="Ringkasan Matkul" component={SummaryScreen} />
      <Tab.Screen name="Daftar Pertemuan" component={MeetingsScreen} />
      <Tab.Screen name="Jadwal Mingguan" component={ScheduleScreen} />
    </Tab.Navigator>
  );
}