import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../services/api';

export default function ProfileScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get('/user/profile');
        const u = res.data.user;
        setName(u.name); setEmail(u.email); setPhone(u.phone || '');
      } catch { Alert.alert('Error', 'Could not load profile'); }
      finally { setLoading(false); }
    };
    fetchProfile();
  }, []);

  const handleUpdate = async () => {
    setSaving(true);
    try {
      const res = await api.put('/user/update', { name, phone });
      await AsyncStorage.setItem('user', JSON.stringify(res.data.user));
      Alert.alert('Success', 'Profile updated!');
      setEditing(false);
    } catch { Alert.alert('Error', 'Could not update profile'); }
    finally { setSaving(false); }
  };

  if (loading) return <ActivityIndicator style={{ flex: 1 }} size="large" color="#9C27B0" />;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{name.charAt(0).toUpperCase()}</Text>
      </View>
      <Text style={styles.emailLabel}>{email}</Text>

      <View style={styles.form}>
        <Text style={styles.label}>Full Name</Text>
        <TextInput style={[styles.input, !editing && styles.inputDisabled]} value={name}
          onChangeText={setName} editable={editing} />

        <Text style={styles.label}>Email Address</Text>
        <TextInput style={[styles.input, styles.inputDisabled]} value={email} editable={false} />

        <Text style={styles.label}>Phone Number</Text>
        <TextInput style={[styles.input, !editing && styles.inputDisabled]} value={phone}
          onChangeText={setPhone} keyboardType="phone-pad" editable={editing} />
      </View>

      {editing ? (
        <View style={styles.btnRow}>
          <TouchableOpacity style={styles.cancelBtn} onPress={() => setEditing(false)}>
            <Text style={{ color: '#888', fontWeight: '600' }}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.saveBtn} onPress={handleUpdate} disabled={saving}>
            {saving ? <ActivityIndicator color="#fff" /> : <Text style={styles.saveBtnText}>Save Changes</Text>}
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity style={styles.editBtn} onPress={() => setEditing(true)}>
          <Text style={styles.editBtnText}>✏️ Edit Profile</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f7fb', padding: 20 },
  avatar: { width: 90, height: 90, borderRadius: 45, backgroundColor: '#9C27B0', justifyContent: 'center', alignItems: 'center', alignSelf: 'center', marginTop: 20 },
  avatarText: { fontSize: 38, color: '#fff', fontWeight: 'bold' },
  emailLabel: { textAlign: 'center', color: '#888', marginTop: 8, marginBottom: 24 },
  form: { backgroundColor: '#fff', borderRadius: 14, padding: 16, elevation: 2, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4 },
  label: { fontSize: 13, fontWeight: '600', color: '#555', marginBottom: 6, marginTop: 12 },
  input: { backgroundColor: '#f5f7fb', borderRadius: 10, padding: 12, fontSize: 15, borderWidth: 1, borderColor: '#dde3ef' },
  inputDisabled: { backgroundColor: '#eaeaea', color: '#aaa' },
  editBtn: { backgroundColor: '#9C27B0', borderRadius: 12, padding: 14, alignItems: 'center', marginTop: 20 },
  editBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
  btnRow: { flexDirection: 'row', gap: 12, marginTop: 20 },
  cancelBtn: { flex: 1, borderRadius: 12, padding: 14, alignItems: 'center', borderWidth: 1, borderColor: '#ddd' },
  saveBtn: { flex: 2, backgroundColor: '#9C27B0', borderRadius: 12, padding: 14, alignItems: 'center' },
  saveBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
});
