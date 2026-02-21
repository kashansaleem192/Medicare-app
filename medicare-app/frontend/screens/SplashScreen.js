import React, { useEffect } from 'react';
import { View, Text, StyleSheet, StatusBar } from 'react-native';

export default function SplashScreen({ navigation }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Login');
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Text style={styles.icon}>🏥</Text>
      <Text style={styles.title}>MediCare</Text>
      <Text style={styles.subtitle}>Your Health, Our Priority</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1A73E8', justifyContent: 'center', alignItems: 'center' },
  icon: { fontSize: 80, marginBottom: 16 },
  title: { fontSize: 40, fontWeight: 'bold', color: '#fff', letterSpacing: 1 },
  subtitle: { fontSize: 16, color: '#cce5ff', marginTop: 8 },
});
