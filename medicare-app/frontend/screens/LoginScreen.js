import React, { useState } from 'react';
import { 
  View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView, ActivityIndicator 
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../services/api';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      return Alert.alert('Error', 'Email aur password dono bharo');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return Alert.alert('Error', 'Sahi email format daalo');
    }

    setLoading(true);

    try {
      const res = await api.post('/api/auth/login', { 
        email: email.trim(), 
        password 
      });

      await AsyncStorage.multiSet([
        ['token', res.data.token],
        ['user', JSON.stringify(res.data.user)]
      ]);

      navigation.replace('Home');
    } catch (err) {
      let message = 'Kuch to gadbad hai';
      if (err.response?.data?.message) {
        message = err.response.data.message;
      } else if (err.message.includes('Network')) {
        message = 'Internet check karo ya server band hai';
      }
      Alert.alert('Login Failed', message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Welcome Back 👋</Text>
      <Text style={styles.subtitle}>Login to your MediCare account</Text>

      <TextInput 
        style={styles.input} 
        placeholder="Email Address" 
        value={email}
        onChangeText={setEmail} 
        keyboardType="email-address" 
        autoCapitalize="none"
        autoCorrect={false}
      />
      <TextInput 
        style={styles.input} 
        placeholder="Password" 
        value={password}
        onChangeText={setPassword} 
        secureTextEntry
        autoCapitalize="none"
      />

      <TouchableOpacity 
        style={[styles.btn, loading && styles.btnDisabled]} 
        onPress={handleLogin} 
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.btnText}>Login</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
        <Text style={styles.link}>
          Don't have an account? <Text style={styles.linkBold}>Sign Up</Text>
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flexGrow: 1, 
    backgroundColor: '#f5f7fb', 
    justifyContent: 'center', 
    padding: 24 
  },
  title: { 
    fontSize: 28, 
    fontWeight: 'bold', 
    color: '#1A73E8', 
    marginBottom: 6,
    textAlign: 'center'
  },
  subtitle: { 
    fontSize: 14, 
    color: '#888', 
    marginBottom: 32,
    textAlign: 'center'
  },
  input: { 
    backgroundColor: '#fff', 
    borderRadius: 10, 
    padding: 14, 
    marginBottom: 14, 
    fontSize: 15, 
    borderWidth: 1, 
    borderColor: '#dde3ef' 
  },
  btn: { 
    backgroundColor: '#1A73E8', 
    borderRadius: 10, 
    padding: 15, 
    alignItems: 'center', 
    marginTop: 6, 
    marginBottom: 20 
  },
  btnDisabled: {
    backgroundColor: '#7ab0f5',
    opacity: 0.7
  },
  btnText: { 
    color: '#fff', 
    fontWeight: 'bold', 
    fontSize: 16 
  },
  link: { 
    textAlign: 'center', 
    color: '#888', 
    fontSize: 14 
  },
  linkBold: { 
    color: '#1A73E8', 
    fontWeight: 'bold' 
  },
});