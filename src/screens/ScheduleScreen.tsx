import React from 'react';
import { View, Text, SectionList, StyleSheet, ActivityIndicator } from 'react-native';
import { useScheduleData } from '../hooks/useScheduleData';
import { ScheduleItem } from '../types';
import ScheduleCard from '../components/ScheduleCard';

export default function ScheduleScreen() {
  const { data, isLoading } = useScheduleData();

  if (isLoading) return <ActivityIndicator size="large" color="#4F46E5" style={styles.centered} />;

  const renderItem = ({ item }: { item: ScheduleItem }) => (
    <ScheduleCard schedule={item} />
  );

  return (
    <View style={styles.container}>
      <SectionList
        sections={data?.schedules || []}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        // Header seksi memiliki gaya berbeda 
        renderSectionHeader={({ section: { title } }) => (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{title}</Text>
          </View>
        )}
        contentContainerStyle={styles.listContainer}
        stickySectionHeadersEnabled={false} // Dimatikan agar desain lebih smooth saat di-scroll
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  centered: { flex: 1, justifyContent: 'center' },
  listContainer: { padding: 20 },
  sectionHeader: { 
    backgroundColor: '#312E81', // Indigo tua
    paddingVertical: 8,
    paddingHorizontal: 16, 
    borderRadius: 20, // Bentuk pil
    marginTop: 24, 
    marginBottom: 12,
    alignSelf: 'flex-start',
    elevation: 2,
    shadowColor: '#312E81',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  sectionTitle: { color: '#FFFFFF', fontSize: 15, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 1 }
});