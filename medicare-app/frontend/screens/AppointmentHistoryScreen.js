import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Alert, RefreshControl } from 'react-native';
import api from '../services/api';

const statusColor = { Completed: '#34A853', Cancelled: '#EA4335', Confirmed: '#1A73E8' };

export default function AppointmentHistoryScreen() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchHistory = async () => {
    try {
      const res = await api.get('/appointments/history');
      setAppointments(res.data.appointments);
    } catch {
      Alert.alert('Error', 'Could not load history');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => { fetchHistory(); }, []);

  if (loading) return <ActivityIndicator style={{ flex: 1 }} size="large" color="#1A73E8" />;

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Appointment History 🗂️</Text>
      <FlatList
        data={appointments}
        keyExtractor={(item) => item._id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); fetchHistory(); }} />}
        ListEmptyComponent={<Text style={styles.empty}>No past appointments found</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.doctor}>{item.doctorName}</Text>
              <View style={[styles.badge, { backgroundColor: statusColor[item.status] || '#999' }]}>
                <Text style={styles.badgeText}>{item.status}</Text>
              </View>
            </View>
            <Text style={styles.detail}>📅 {new Date(item.date).toDateString()}</Text>
            <Text style={styles.detail}>🕐 {item.timeSlot}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f7fb', padding: 16 },
  heading: { fontSize: 20, fontWeight: 'bold', color: '#1A73E8', marginBottom: 16, marginTop: 6 },
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 16, marginBottom: 12, elevation: 2, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  doctor: { fontSize: 16, fontWeight: 'bold', color: '#222' },
  badge: { borderRadius: 20, paddingVertical: 3, paddingHorizontal: 10 },
  badgeText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
  detail: { color: '#555', fontSize: 14, marginBottom: 4 },
  empty: { textAlign: 'center', color: '#aaa', marginTop: 60, fontSize: 16 },
});
