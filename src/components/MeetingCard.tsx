import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Meeting } from '../types';

interface MeetingCardProps {
  meeting: Meeting;
}

export default function MeetingCard({ meeting }: MeetingCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>{meeting.courseName}</Text>
        <Text style={styles.meetingBadge}>Pert. {meeting.meetingNumber}</Text>
      </View>
      <View style={styles.divider} />
      <Text style={styles.topic}>{meeting.topic}</Text>
      <Text style={styles.date}>{meeting.date}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { 
    padding: 16, 
    backgroundColor: '#FFFFFF', 
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: { fontSize: 15, fontWeight: '700', color: '#334155', flex: 1 },
  meetingBadge: {
    backgroundColor: '#F1F5F9',
    color: '#475569',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    fontSize: 12,
    fontWeight: '700',
    overflow: 'hidden',
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 10,
  },
  topic: { fontSize: 16, fontWeight: '600', color: '#0F172A' },
  date: { fontSize: 13, color: '#10B981', marginTop: 6, fontWeight: '600' } // Warna Emerald
});