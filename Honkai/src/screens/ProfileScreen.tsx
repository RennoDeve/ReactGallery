import React, { useState, useEffect } from 'react';
import { View, Text, Image, Button, ActivityIndicator, Alert, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { auth, db } from '../services/firebase-config';
import { doc, setDoc, getDoc, deleteDoc } from 'firebase/firestore';
import { deleteUser } from 'firebase/auth';

const ProfileScreen = ({ navigation }: any) => {
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [serverLocation, setServerLocation] = useState<string>('Desconocido');
  const [loading, setLoading] = useState<boolean>(true);
  const [name, setName] = useState<string>('No disponible');
  const [age, setAge] = useState<string>('No disponible');
  const [editNameMode, setEditNameMode] = useState<boolean>(false);
  const [editAgeMode, setEditAgeMode] = useState<boolean>(false);
  const [tempName, setTempName] = useState<string>('');
  const [tempAge, setTempAge] = useState<string>('');

  const user = auth.currentUser;

  useEffect(() => {
    const fetchUserData = async () => {
      if (!user) return;

      try {
        const userRef = doc(db, 'usuarios', user.uid);
        const docSnap = await getDoc(userRef);

        if (docSnap.exists()) {
          const userData = docSnap.data();
          if (userData.profileImage) setProfileImage(userData.profileImage);
          if (userData.nombre) setName(userData.nombre);
          if (userData.edad) setAge(userData.edad.toString());
        }

        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          setLoading(false);
          return;
        }

        const location = await Location.getCurrentPositionAsync({});
        const region = await Location.reverseGeocodeAsync(location.coords);
        if (region.length > 0) {
          const country = region[0].country || 'Desconocido';
          setServerLocation(country);
        } else {
          setServerLocation('Desconocido');
        }
      } catch (error) {
        console.error('Error cargando datos del perfil:', error);
        Alert.alert('Error', 'No se pudieron cargar los datos del perfil.');
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [user]);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled && result.assets) {
      const uri = result.assets[0].uri;
      setProfileImage(uri);

      if (user) {
        const userRef = doc(db, 'usuarios', user.uid);
        await setDoc(userRef, { profileImage: uri }, { merge: true });
      }
    }
  };

  const handleUpdateName = async () => {
    if (user && tempName.trim()) {
      const userRef = doc(db, 'usuarios', user.uid);
      await setDoc(userRef, { nombre: tempName }, { merge: true });
      setName(tempName);
      setEditNameMode(false);
      setTempName('');
    }
  };

  const handleUpdateAge = async () => {
    if (user && tempAge.trim() && !isNaN(Number(tempAge))) {
      const userRef = doc(db, 'usuarios', user.uid);
      await setDoc(userRef, { edad: Number(tempAge) }, { merge: true });
      setAge(tempAge);
      setEditAgeMode(false);
      setTempAge('');
    } else {
      Alert.alert('Edad inválida', 'Por favor ingresa un número válido.');
    }
  };

  const handleDeleteAccount = async () => {
    Alert.alert(
      'Confirmar eliminación',
      '¿Estás seguro de que deseas eliminar tu cuenta? Esta acción no se puede deshacer.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            if (user) {
              try {
                const userRef = doc(db, 'usuarios', user.uid);
                await deleteDoc(userRef);
                await deleteUser(user);
                navigation.replace('Inicio');
              } catch (error) {
                console.error('Error al eliminar cuenta:', error);
                Alert.alert('Error', 'No se pudo eliminar la cuenta.');
              }
            }
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1976D2" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.email}>Correo: {user?.email || 'No disponible'}</Text>

      <Image
        source={profileImage ? { uri: profileImage } : require('../imagenes/profile.jpg')}
        style={styles.profileImage}
      />

      <TouchableOpacity style={styles.button} onPress={pickImage}>
        <Text style={styles.buttonText}>Seleccionar foto</Text>
      </TouchableOpacity>

      <Text style={styles.infoLabel}>🌎 Servidor: {serverLocation}</Text>

      
      <Text style={styles.infoLabel}>Nombre:</Text>
      {editNameMode ? (
        <View style={styles.editBlock}>
          <TextInput
            style={styles.input}
            placeholder="Nuevo nombre"
            value={tempName}
            onChangeText={setTempName}
          />
          <Button title="Guardar nombre" onPress={handleUpdateName} />
        </View>
      ) : (
        <>
          <Text style={styles.infoValue}>{name}</Text>
          <TouchableOpacity onPress={() => setEditNameMode(true)}>
            <Text style={styles.editButton}>Editar nombre</Text>
          </TouchableOpacity>
        </>
      )}

      {/* Edad */}
      <Text style={styles.infoLabel}>Edad:</Text>
      {editAgeMode ? (
        <View style={styles.editBlock}>
          <TextInput
            style={styles.input}
            placeholder="Nueva edad"
            value={tempAge}
            onChangeText={setTempAge}
            keyboardType="numeric"
          />
          <Button title="Guardar edad" onPress={handleUpdateAge} />
        </View>
      ) : (
        <>
          <Text style={styles.infoValue}>{age}</Text>
          <TouchableOpacity onPress={() => setEditAgeMode(true)}>
            <Text style={styles.editButton}>Editar edad</Text>
          </TouchableOpacity>
        </>
      )}

      <TouchableOpacity style={styles.deleteButton} onPress={handleDeleteAccount}>
        <Text style={styles.deleteButtonText}> Eliminar cuenta</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.goBackButton} onPress={() => navigation.goBack()}>
        <Text style={styles.goBackButtonText}> Volver</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', padding: 20 },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20, color: '#333' },
  email: { fontSize: 18, marginBottom: 10, color: '#555' },
  profileImage: {
    width: 150, height: 150, borderRadius: 75, borderWidth: 2,
    borderColor: '#1976D2', marginBottom: 20,
  },
  button: {
    backgroundColor: '#1976D2', padding: 15, borderRadius: 8,
    alignItems: 'center', marginBottom: 20,
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  serverText: { fontSize: 18, color: '#555', marginBottom: 20 },
  infoLabel: { fontSize: 16, fontWeight: 'bold', marginTop: 10 , color:'#FFF'},
  infoValue: { fontSize: 16, color: '#CCC', marginBottom: 5, },
  editButton: { color: '#1976D2', fontSize: 14, marginBottom: 10 },
  input: {
    borderColor: '#ccc', borderWidth: 1, padding: 8,
    borderRadius: 5, width: 200, marginBottom: 10,
  },
  editBlock: { alignItems: 'center', marginBottom: 15 },
  deleteButton: {
    backgroundColor: '#D32F2F', padding: 12, borderRadius: 8,
    marginTop: 20, marginBottom: 10,
  },
  deleteButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  goBackButton: {
    backgroundColor: '#555', padding: 12, borderRadius: 5,
  },
  goBackButtonText: { color: '#fff', fontSize: 16 },
});

export default ProfileScreen;
