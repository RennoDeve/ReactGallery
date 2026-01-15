import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image, Alert, ScrollView } from 'react-native';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { getDoc, doc } from 'firebase/firestore';
import { BlurView } from 'expo-blur';
import { auth, db } from '../services/firebase-config';

const fondo = require('../imagenes/fondo.jpg');
const logo = require('../imagenes/hoyoverse.png');

const SignInScreen = ({ navigation, onLoginSuccess }: { navigation: any, onLoginSuccess: () => void }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const validarDatos = () => {
    if (!email || !password) {
      Alert.alert('Campos incompletos', 'Por favor llena todos los campos.');
      return false;
    }

    if (!email.includes('@')) {
      Alert.alert('Correo inválido', 'Ingresa un correo electrónico válido.');
      return false;
    }

    return true;
  };

  const handleSignIn = async () => {
    if (!validarDatos()) return;

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      const docRef = doc(db, 'usuarios', user.uid);
      const docSnap = await getDoc(docRef);

      if (!docSnap.exists()) {
        Alert.alert('Error', 'Esta cuenta no tiene datos registrados.');
        return;
      }

      console.log('Usuario autenticado:', user);
      onLoginSuccess();
    } catch (error: any) {
      console.log('Error al iniciar sesión:', error.message);
      Alert.alert('Error', 'Correo o contraseña incorrectos, o error de red.');
    }
  };

  return (
    <View style={styles.container}>
      <Image source={fondo} style={[styles.image, StyleSheet.absoluteFill]} />
      <ScrollView contentContainerStyle={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <BlurView intensity={100}>
          <View style={styles.login}>
            <Image source={logo} style={styles.logo} />
            <TextInput style={styles.input} placeholder="Correo..." onChangeText={setEmail} value={email} keyboardType="email-address" autoCapitalize="none" />
            <TextInput style={styles.input} placeholder="Contraseña..." secureTextEntry onChangeText={setPassword} value={password} />

            <TouchableOpacity style={styles.button} onPress={handleSignIn}>
              <Text style={styles.buttonText}>Iniciar sesión</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
              <Text style={styles.linkText}>¿No tienes cuenta? Crear una</Text>
            </TouchableOpacity>
          </View>
        </BlurView>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  image: { width: '100%', height: '100%', resizeMode: 'cover' },
  login: { width: 350, height: 500, borderRadius: 10, borderWidth: 2, padding: 10, alignItems: 'center' },
  logo: { width: 200, height: 45, marginBottom: 30 },
  input: { width: 250, height: 50, borderColor: '#fff', borderWidth: 2, borderRadius: 10, marginVertical: 10, backgroundColor: '#ffffff90', paddingHorizontal: 10 },
  button: { width: 250, height: 40, borderRadius: 10, backgroundColor: '#00CFEB90', alignItems: 'center', justifyContent: 'center', marginVertical: 10 },
  buttonText: { color: 'white', fontSize: 17 },
  linkText: { color: '#00CFEB', marginTop: 10 },
});

export default SignInScreen;
