import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image, Alert, ScrollView } from 'react-native';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { BlurView } from 'expo-blur';
import { auth, db } from '../services/firebase-config';

const fondo = require('../imagenes/fondo.jpg');
const logo = require('../imagenes/hoyoverse.png');

const SignUpScreen = ({ navigation, onLoginSuccess }: { navigation: any, onLoginSuccess: () => void }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nombre, setNombre] = useState('');
  const [edad, setEdad] = useState('');

  const handleSignUp = async () => {
    if (!nombre.trim() || !edad.trim()) {
      Alert.alert('Campos incompletos', 'Por favor, completa todos los campos.');
      return;
    }

    const edadNum = parseInt(edad);
    if (isNaN(edadNum) || edadNum <= 0) {
      Alert.alert('Edad inválida', 'Por favor, introduce una edad válida.');
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      await setDoc(doc(db, 'usuarios', user.uid), {
        nombre,
        edad: edadNum,
        favoritos: [],
        apodos: {}
      });

      console.log('Cuenta creada:', user);
      onLoginSuccess();
    } catch (error: any) {
      console.log('Error al crear cuenta:', error.message);
      Alert.alert('Error', error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Image source={fondo} style={[styles.image, StyleSheet.absoluteFill]} />
      <ScrollView contentContainerStyle={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <BlurView intensity={100}>
          <View style={styles.login}>
            <Image source={logo} style={styles.logo} />
            <TextInput style={styles.input} placeholder="Nombre..." onChangeText={setNombre} value={nombre} />
            <TextInput style={styles.input} placeholder="Edad..." keyboardType="numeric" onChangeText={setEdad} value={edad} />
            <TextInput style={styles.input} placeholder="Correo..." onChangeText={setEmail} value={email} />
            <TextInput style={styles.input} placeholder="Contraseña..." secureTextEntry onChangeText={setPassword} value={password} />

            <TouchableOpacity style={styles.button} onPress={handleSignUp}>
              <Text style={styles.buttonText}>Crear cuenta</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
              <Text style={styles.linkText}>¿Ya tienes cuenta? Inicia sesión</Text>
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
  login: { width: 350, height: 600, borderRadius: 10, borderWidth: 2, padding: 10, alignItems: 'center' },
  logo: { width: 200, height: 45, marginBottom: 30 },
  input: { width: 250, height: 50, borderColor: '#fff', borderWidth: 2, borderRadius: 10, marginVertical: 10, backgroundColor: '#ffffff90' },
  button: { width: 250, height: 40, borderRadius: 10, backgroundColor: '#00CFEB90', alignItems: 'center', justifyContent: 'center', marginVertical: 10 },
  buttonText: { color: 'white', fontSize: 17 },
  linkText: { color: '#00CFEB', marginTop: 10 },
});

export default SignUpScreen;