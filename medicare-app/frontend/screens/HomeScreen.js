import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const MenuItem = ({ icon, label, color, onPress }) => (
  <TouchableOpacity style={[styles.card, { borderLeftColor: color }]} onPress={onPress}>
    <Text style={styles.cardIcon}>{icon}</Text>
    <Text style={styles.cardLabel}>{label}</Text>
    <Text style={styles.arrow}>›</Text>
  </TouchableOpacity>
);

export default function HomeScreen({ navigation }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    AsyncStorage.getItem('user').then((u) => u && setUser(JSON.parse(u)));
  }, []);

  const handleLogout = async () => {
    Alert.alert('Logout', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout', style: 'destructive', onPress: async () => {
          await AsyncStorage.multiRemove(['token', 'user']);
          navigation.replace('Login');
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, {user?.name?.split(' ')[0] || 'User'} 👋</Text>
          <Text style={styles.headerSub}>What do you need today?</Text>
        </View>
        <TouchableOpacity onPress={handleLogout}>
          <Text style={styles.logout}>Logout</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>🏥 MediCare</Text>
        <Text style={styles.bannerText}>Manage your health at your fingertips</Text>
      </View>

      <Text style={styles.sectionTitle}>Quick Access</Text>

      <MenuItem icon="📅" label="Book New Appointment" color="#1A73E8" onPress={() => navigation.navigate('BookAppointment')} />
      <MenuItem icon="⏰" label="Upcoming Appointments" color="#34A853" onPress={() => navigation.navigate('UpcomingAppointments')} />
      <MenuItem icon="🗂️" label="Appointment History" color="#FBBC04" onPress={() => navigation.navigate('AppointmentHistory')} />
      <MenuItem icon="📁" label="Medical Records" color="#EA4335" onPress={() => navigation.navigate('MedicalRecords')} />
      <MenuItem icon="👤" label="My Profile" color="#9C27B0" onPress={() => navigation.navigate('Profile')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f7fb' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingTop: 50, backgroundColor: '#1A73E8' },
  greeting: { fontSize: 22, fontWeight: 'bold', color: '#fff' },
  headerSub: { fontSize: 13, color: '#cce5ff', marginTop: 2 },
  logout: { color: '#fff', fontSize: 13, borderWidth: 1, borderColor: '#fff', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20 },
  banner: { margin: 16, backgroundColor: '#fff', borderRadius: 14, padding: 20, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 6, elevation: 2 },
  bannerTitle: { fontSize: 20, fontWeight: 'bold', color: '#1A73E8' },
  bannerText: { color: '#888', marginTop: 4 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#333', marginLeft: 16, marginBottom: 8 },
  card: { backgroundColor: '#fff', marginHorizontal: 16, marginBottom: 10, borderRadius: 12, padding: 16, flexDirection: 'row', alignItems: 'center', borderLeftWidth: 4, elevation: 1, shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 4 },
  cardIcon: { fontSize: 24, marginRight: 14 },
  cardLabel: { flex: 1, fontSize: 15, fontWeight: '600', color: '#333' },
  arrow: { fontSize: 22, color: '#bbb' },
});
