import React from 'react';
import { Button, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>¡Bienvenido!</Text>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Resumen</Text>
          <Text>Usuarios activos: 120</Text>
          <Text>Notificaciones: 3</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Accesos rápidos</Text>
          <Button title="Ver perfil" onPress={() => {}} />
          <Button title="Configuración" onPress={() => {}} />
        </View>
        {/* Aquí puedes agregar más tarjetas, gráficas, etc. */}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f7f7f7',
  },
  container: {
    flexGrow: 1,
    padding: 16,
    backgroundColor: '#f7f7f7',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
});