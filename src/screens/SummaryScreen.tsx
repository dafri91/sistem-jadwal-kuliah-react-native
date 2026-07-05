import React from 'react';
import { Text, ScrollView, StyleSheet, ActivityIndicator, View } from 'react-native';
import { useScheduleData } from '../hooks/useScheduleData';
import CourseCard from '../components/CourseCard';

export default function SummaryScreen() {
  const { data, isLoading } = useScheduleData();

  if (isLoading) return <ActivityIndicator size="large" color="#4F46E5" style={styles.centered} />;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.headerWrapper}>
        <Text style={styles.header}>Mata Kuliah</Text>
        <Text style={styles.subHeader}>Semester Ini</Text>
      </View>
      
      {/* Menggunakan map() dengan key unik  */}
      {data?.courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  contentContainer: { padding: 20 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  headerWrapper: { marginBottom: 24, marginTop: 8 },
  header: { fontSize: 28, fontWeight: '800', color: '#0F172A' },
  subHeader: { fontSize: 16, fontWeight: '600', color: '#64748B', marginTop: 4 }
});