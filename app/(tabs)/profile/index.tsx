import { useRouter } from 'expo-router';
import React from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';


export default function ProfileScreen() {
  const router = useRouter();
  // Datos de ejemplo
  const user = {
    name: 'Cristian Medina',
    email: 'cristian@example.com',
    phone: '+57 300 123 4567',
    role: 'Administrador',
    location: 'Bogotá, Colombia',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
  };

  const handleLogout = () => {
    router.replace('/(auth)/Login');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.profileHeader}>
          <Image source={{ uri: user.avatar }} style={styles.avatar} />
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.email}>{user.email}</Text>
          <Text style={styles.info}>{user.role} · {user.location}</Text>
          <Text style={styles.info}>{user.phone}</Text>
        </View>

        <View style={styles.optionsContainer}>
          <TouchableOpacity style={styles.option}>
            <Text style={styles.optionText}>Editar perfil</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.option}>
            <Text style={styles.optionText}>Cambiar contraseña</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.option}>
            <Text style={styles.optionText}>Notificaciones</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.option}>
            <Text style={styles.optionText}>Privacidad</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.option}>
            <Text style={styles.optionText}>Historial de actividad</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.option}>
            <Text style={styles.optionText}>Soporte</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.option} onPress={handleLogout}>
            <Text style={styles.optionText}>Cerrar sesión</Text>
          </TouchableOpacity>
        </View>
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
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#f7f7f7',
    flexGrow: 1,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 32,
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    marginBottom: 16,
    backgroundColor: '#e0e0e0',
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  email: {
    fontSize: 16,
    color: '#666',
    marginBottom: 2,
  },
  info: {
    fontSize: 14,
    color: '#888',
  },
  optionsContainer: {
    width: '100%',
    marginTop: 16,
  },
  option: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 8,
    marginBottom: 12,
    elevation: 1,
  },
  optionText: {
    fontSize: 16,
    color: '#333',
  },
});