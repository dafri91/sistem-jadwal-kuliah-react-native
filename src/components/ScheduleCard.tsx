import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ScheduleItem } from '../types';

interface ScheduleCardProps {
  schedule: ScheduleItem;
}

export default function ScheduleCard({ schedule }: ScheduleCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.time}>{schedule.time}</Text>
      <View style={styles.content}>
        <Text style={styles.title}>{schedule.courseName}</Text>
        <Text style={styles.room}>Ruang: {schedule.room}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { 
    backgroundColor: '#FFFFFF', 
    padding: 16, 
    marginBottom: 10, 
    borderRadius: 12, 
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    flexDirection: 'row',
    alignItems: 'center',
  },
  time: { 
    fontSize: 14, 
    fontWeight: '800', 
    color: '#38BDF8', // Warna Sky Blue
    marginRight: 16,
    width: 90,
  },
  content: { flex: 1 },
  title: { fontSize: 16, fontWeight: '700', color: '#1E293B' },
  room: { fontSize: 13, color: '#64748B', marginTop: 4, fontWeight: '500' }
});