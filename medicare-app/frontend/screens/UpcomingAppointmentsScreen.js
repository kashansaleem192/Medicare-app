import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, TouchableOpacity, Alert, RefreshControl } from 'react-native';
import api from '../services/api';

const statusColor = { Confirmed: '#34A853', Pending: '#FBBC04', Cancelled: '#EA4335' };

export default function UpcomingAppointmentsScreen() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchAppointments = async () => {
    try {
      const res = await api.get('/appointments/upcoming');
      setAppointments(res.data.appointments);
    } catch (err) {
      Alert.alert('Error', 'Could not load appointments');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => { fetchAppointments(); }, []);

  const cancelAppointment = async (id) => {
    Alert.alert('Cancel', 'Cancel this appointment?', [
      { text: 'No', style: 'cancel' },
      {
        text: 'Yes', style: 'destructive', onPress: async () => {
          try {
            await api.put(`/appointments/${id}/cancel`);
            fetchAppointments();
          } catch {
            Alert.alert('Error', 'Could not cancel');
          }
        },
      },
    ]);
  };

  if (loading) return <ActivityIndicator style={{ flex: 1 }} size="large" color="#1A73E8" />;

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Upcoming Appointments ⏰</Text>
      <FlatList
        data={appointments}
        keyExtractor={(item) => item._id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); fetchAppointments(); }} />}
        ListEmptyComponent={<Text style={styles.empty}>No upcoming appointments</Text>}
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
            {item.notes ? <Text style={styles.detail}>📝 {item.notes}</Text> : null}
            <TouchableOpacity style={styles.cancelBtn} onPress={() => cancelAppointment(item._id)}>
              <Text style={styles.cancelText}>Cancel Appointment</Text>
            </TouchableOpacity>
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
  cancelBtn: { marginTop: 10, borderWidth: 1, borderColor: '#EA4335', borderRadius: 8, padding: 9, alignItems: 'center' },
  cancelText: { color: '#EA4335', fontWeight: '600', fontSize: 13 },
  empty: { textAlign: 'center', color: '#aaa', marginTop: 60, fontSize: 16 },
});
