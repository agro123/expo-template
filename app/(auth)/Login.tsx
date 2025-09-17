import { Button, InputItem, Toast, WhiteSpace, WingBlank } from '@ant-design/react-native';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';


import * as SecureStore from 'expo-secure-store';


async function saveCredentials(token: string, username: string, password: string) {
  await SecureStore.setItemAsync('token', token);
  await SecureStore.setItemAsync('username', username);
  await SecureStore.setItemAsync('password', password);
}

export default function LoginScreen() {

  const router = useRouter();
  
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const onLogin = async () => {
    if (!username || !password) {
      Toast.fail('Por favor llena todos los campos', 2);
      return;
    }
    Toast.success(`Bienvenido, ${username}`, 2);
    const token = 'fake-jwt-token';
    await saveCredentials(token, username, password);
    // Redirigir a (tabs) y reemplazar el historial para no poder volver atrás
    router.replace('/(tabs)/home');
  };

  return (
      <WingBlank style={styles.container}>
        <WhiteSpace size="xl" />

        <View style={styles.logoContainer}>
          <Image
            source={require('@/assets/images/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Usuario</Text>
          <InputItem
            clear
            value={username}
            onChange={setUsername}
            placeholder="Ingresa tu usuario"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Contraseña</Text>
          <InputItem
            clear
            type="password"
            value={password}
            onChange={setPassword}
            placeholder="Ingresa tu contraseña"
          />
        </View>

        <WhiteSpace size="lg" />
        
        <Button type="primary" onPress={onLogin}>
          Iniciar sesión
        </Button>

        <WhiteSpace size="lg" />

        <View style={styles.versionContainer}>
          <Text style={styles.versionLabel}>
            v{'1.0.0'}
          </Text>
        </View>
      </WingBlank>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    paddingTop: 60,
  },
  field: {
    marginBottom: 20,
  },
  label: {
    marginBottom: 6,
    fontWeight: '600',
    color: '#333',
  },
  logoContainer: {
    alignItems: 'center',
  },
  logo: {
    width: 120,
    height: 120,
  },
  versionContainer: {
    position: 'absolute',
    left: 16,
    bottom: 16,
  },
  versionLabel: {
    fontSize: 12,
    color: '#888',
  },
});
