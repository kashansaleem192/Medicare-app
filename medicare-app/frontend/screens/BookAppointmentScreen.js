import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView, ActivityIndicator } from 'react-native';
import api from '../services/api';

const DOCTORS = ['Dr. Ahmed Khan', 'Dr. Sara Malik', 'Dr. Usman Ali', 'Dr. Fatima Noor', 'Dr. Bilal Raza'];
const TIME_SLOTS = ['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'];

export default function BookAppointmentScreen({ navigation }) {
  const [doctor, setDoctor] = useState('');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const handleBook = async () => {
    if (!doctor || !date || !timeSlot) return Alert.alert('Error', 'Please select doctor, date and time slot');
    setLoading(true);
    try {
      await api.post('/appointments/book', { doctorName: doctor, date, timeSlot, notes });
      Alert.alert('Success ✅', 'Appointment booked successfully!', [{ text: 'OK', onPress: () => navigation.goBack() }]);
    } catch (err) {
      Alert.alert('Failed', err.response?.data?.message || 'Could not book appointment');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Book Appointment 📅</Text>

      <Text style={styles.label}>Select Doctor</Text>
      <View style={styles.optionGroup}>
        {DOCTORS.map((d) => (
          <TouchableOpacity key={d} style={[styles.option, doctor === d && styles.optionActive]} onPress={() => setDoctor(d)}>
            <Text style={[styles.optionText, doctor === d && styles.optionTextActive]}>{d}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Date (YYYY-MM-DD)</Text>
      <TextInput style={styles.input} placeholder="e.g. 2026-03-15" value={date} onChangeText={setDate} />

      <Text style={styles.label}>Select Time Slot</Text>
      <View style={styles.timeGrid}>
        {TIME_SLOTS.map((t) => (
          <TouchableOpacity key={t} style={[styles.timeSlot, timeSlot === t && styles.timeSlotActive]} onPress={() => setTimeSlot(t)}>
            <Text style={[styles.timeText, timeSlot === t && styles.timeTextActive]}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Notes (Optional)</Text>
      <TextInput style={[styles.input, { height: 80 }]} placeholder="Any special instructions..." value={notes}
        onChangeText={setNotes} multiline />

      <TouchableOpacity style={styles.btn} onPress={handleBook} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Confirm Appointment</Text>}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f7fb', padding: 16 },
  heading: { fontSize: 22, fontWeight: 'bold', color: '#1A73E8', marginBottom: 20, marginTop: 10 },
  label: { fontSize: 14, fontWeight: '600', color: '#555', marginBottom: 8, marginTop: 14 },
  input: { backgroundColor: '#fff', borderRadius: 10, padding: 13, fontSize: 15, borderWidth: 1, borderColor: '#dde3ef' },
  optionGroup: { gap: 8 },
  option: { padding: 12, borderRadius: 10, borderWidth: 1, borderColor: '#dde3ef', backgroundColor: '#fff' },
  optionActive: { backgroundColor: '#1A73E8', borderColor: '#1A73E8' },
  optionText: { color: '#333', fontSize: 14 },
  optionTextActive: { color: '#fff', fontWeight: 'bold' },
  timeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  timeSlot: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: 8, borderWidth: 1, borderColor: '#dde3ef', backgroundColor: '#fff' },
  timeSlotActive: { backgroundColor: '#1A73E8', borderColor: '#1A73E8' },
  timeText: { color: '#333', fontSize: 13 },
  timeTextActive: { color: '#fff', fontWeight: 'bold' },
  btn: { backgroundColor: '#1A73E8', borderRadius: 12, padding: 15, alignItems: 'center', marginTop: 24, marginBottom: 40 },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
