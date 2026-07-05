import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Course } from '../types';

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.contentContainer}>
        <Text style={styles.title}>{course.name}</Text>
        <Text style={styles.codeBadge}>{course.code}</Text>
      </View>
      <Text style={styles.detail}>
        {course.sks} SKS • {course.lecturer}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { 
    backgroundColor: '#FFFFFF', 
    padding: 18, 
    marginBottom: 14, 
    borderRadius: 16, 
    borderLeftWidth: 6,
    borderLeftColor: '#4F46E5', // Warna Indigo modern
    elevation: 3,
    shadowColor: '#94A3B8',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  contentContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: { fontSize: 18, fontWeight: '700', color: '#1E293B', flex: 1 },
  codeBadge: {
    backgroundColor: '#EEF2FF',
    color: '#4F46E5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    fontSize: 12,
    fontWeight: '600',
    overflow: 'hidden',
  },
  detail: { fontSize: 14, color: '#64748B', fontWeight: '500' }
});