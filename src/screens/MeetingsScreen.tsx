import React from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { useScheduleData } from '../hooks/useScheduleData';
import { useScheduleStore } from '../store/useScheduleStore';
import { Meeting } from '../types';
import MeetingCard from '../components/MeetingCard';

export default function MeetingsScreen() {
  const { data, isLoading } = useScheduleData();
  const semesterInfo = useScheduleStore((state) => state.semesterInfo);

  if (isLoading) return <ActivityIndicator size="large" color="#4F46E5" style={styles.centered} />;

  const renderItem = ({ item }: { item: Meeting }) => (
    <MeetingCard meeting={item} />
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={data?.meetings}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        // Wajib mengimplementasikan keempat props 
        keyExtractor={(item) => item.id} // 
        ItemSeparatorComponent={() => <View style={styles.separator} />} // 
        ListHeaderComponent={ //
          <View style={styles.headerContainer}>
            <Text style={styles.header}>Agenda Perkuliahan</Text>
            <View style={styles.badgeContainer}>
              <Text style={styles.subHeader}>Total {data?.meetings?.length || 0} pertemuan</Text>
              <Text style={styles.semesterBadge}>{semesterInfo}</Text>
            </View>
          </View>
        }
        ListEmptyComponent={<Text style={styles.empty}>Belum ada data pertemuan.</Text>} // 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  centered: { flex: 1, justifyContent: 'center' },
  listContainer: { padding: 20 },
  headerContainer: { marginBottom: 24, marginTop: 8 },
  header: { fontSize: 28, fontWeight: '800', color: '#0F172A' },
  badgeContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  subHeader: { fontSize: 14, color: '#64748B', fontWeight: '500', marginRight: 10 },
  semesterBadge: { backgroundColor: '#E0E7FF', color: '#4338CA', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4, fontSize: 12, fontWeight: '700', overflow: 'hidden' },
  separator: { height: 16 },
  empty: { textAlign: 'center', marginTop: 40, fontStyle: 'italic', color: '#94A3B8' }
});