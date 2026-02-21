import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Alert, TouchableOpacity, TextInput, Modal, RefreshControl } from 'react-native';
import api from '../services/api';

const typeIcon = { 'Lab Report': '🧪', 'Prescription': '💊', 'X-Ray': '🩻', 'Scan': '📷', 'Other': '📄' };

export default function MedicalRecordsScreen() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [title, setTitle] = useState('');
  const [type, setType] = useState('Other');
  const [description, setDescription] = useState('');
  const [saving, setSaving] = useState(false);

  const fetchRecords = async () => {
    try {
      const res = await api.get('/records');
      setRecords(res.data.records);
    } catch { Alert.alert('Error', 'Could not load records'); }
    finally { setLoading(false); setRefreshing(false); }
  };

  useEffect(() => { fetchRecords(); }, []);

  const addRecord = async () => {
    if (!title) return Alert.alert('Error', 'Title is required');
    setSaving(true);
    try {
      await api.post('/records/upload', { title, type, description });
      setModalVisible(false); setTitle(''); setType('Other'); setDescription('');
      fetchRecords();
    } catch { Alert.alert('Error', 'Could not save record'); }
    finally { setSaving(false); }
  };

  const deleteRecord = (id) => {
    Alert.alert('Delete', 'Delete this record?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: async () => { await api.delete(`/records/${id}`); fetchRecords(); } },
    ]);
  };

  if (loading) return <ActivityIndicator style={{ flex: 1 }} size="large" color="#EA4335" />;

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <Text style={styles.heading}>Medical Records 📁</Text>
        <TouchableOpacity style={styles.addBtn} onPress={() => setModalVisible(true)}>
          <Text style={styles.addBtnText}>+ Add</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={records}
        keyExtractor={(item) => item._id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); fetchRecords(); }} />}
        ListEmptyComponent={<Text style={styles.empty}>No medical records found</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.icon}>{typeIcon[item.type] || '📄'}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.sub}>{item.type} • {new Date(item.date).toDateString()}</Text>
              </View>
              <TouchableOpacity onPress={() => deleteRecord(item._id)}>
                <Text style={styles.del}>🗑️</Text>
              </TouchableOpacity>
            </View>
            {item.description ? <Text style={styles.desc}>{item.description}</Text> : null}
          </View>
        )}
      />

      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Add Medical Record</Text>
            <TextInput style={styles.input} placeholder="Title *" value={title} onChangeText={setTitle} />
            <Text style={styles.label}>Type</Text>
            <View style={styles.typeRow}>
              {['Lab Report', 'Prescription', 'X-Ray', 'Scan', 'Other'].map((t) => (
                <TouchableOpacity key={t} style={[styles.typeBtn, type === t && styles.typeBtnActive]} onPress={() => setType(t)}>
                  <Text style={[styles.typeText, type === t && { color: '#fff' }]}>{t}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <TextInput style={[styles.input, { height: 70 }]} placeholder="Description" value={description} onChangeText={setDescription} multiline />
            <View style={styles.modalBtns}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setModalVisible(false)}>
                <Text style={{ color: '#888' }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveBtn} onPress={addRecord} disabled={saving}>
                {saving ? <ActivityIndicator color="#fff" /> : <Text style={{ color: '#fff', fontWeight: 'bold' }}>Save</Text>}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f7fb', padding: 16 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16, marginTop: 6 },
  heading: { fontSize: 20, fontWeight: 'bold', color: '#EA4335' },
  addBtn: { backgroundColor: '#EA4335', paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20 },
  addBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 13 },
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 14, marginBottom: 10, elevation: 2, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  icon: { fontSize: 28 },
  title: { fontWeight: 'bold', fontSize: 15, color: '#222' },
  sub: { color: '#888', fontSize: 12, marginTop: 2 },
  del: { fontSize: 20 },
  desc: { color: '#555', fontSize: 13, marginTop: 8 },
  empty: { textAlign: 'center', color: '#aaa', marginTop: 60, fontSize: 16 },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modal: { backgroundColor: '#fff', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 24 },
  modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 16 },
  input: { backgroundColor: '#f5f7fb', borderRadius: 10, padding: 12, marginBottom: 12, borderWidth: 1, borderColor: '#dde3ef', fontSize: 14 },
  label: { fontSize: 13, color: '#555', marginBottom: 8, fontWeight: '600' },
  typeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 12 },
  typeBtn: { paddingVertical: 5, paddingHorizontal: 10, borderRadius: 20, borderWidth: 1, borderColor: '#dde3ef' },
  typeBtnActive: { backgroundColor: '#EA4335', borderColor: '#EA4335' },
  typeText: { fontSize: 12, color: '#333' },
  modalBtns: { flexDirection: 'row', justifyContent: 'flex-end', gap: 12, marginTop: 8 },
  cancelBtn: { padding: 12 },
  saveBtn: { backgroundColor: '#EA4335', paddingHorizontal: 24, paddingVertical: 11, borderRadius: 10 },
});
