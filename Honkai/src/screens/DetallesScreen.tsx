import React, { useState, useEffect } from 'react';
import { 
  View, Text, Image, TextInput, SafeAreaView, StyleSheet, 
  TouchableOpacity, Alert, ActivityIndicator 
} from 'react-native';
import { globalStyles } from '../styles/globalStyles';
import { db, auth } from '../services/firebase-config';
import { doc, setDoc, getDoc, onSnapshot } from 'firebase/firestore';
import { useFocusEffect } from '@react-navigation/native';

interface DetallesScreenProps {
  route: any;
  isDarkMode: boolean;
  navigation: any;
}

const DetallesScreen = ({ route, isDarkMode, navigation }: DetallesScreenProps) => {
  const [apodo, setApodo] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [personaje, setPersonaje] = useState<any>(null);
  const [saving, setSaving] = useState<boolean>(false);

  
  useFocusEffect(
    React.useCallback(() => {
      if (!route.params?.personaje) {
        Alert.alert('Error', 'No se recibió información del personaje');
        setLoading(false);
        return;
      }

      setPersonaje(route.params.personaje);
      cargarApodo(route.params.personaje.id);
      
      return () => {
        
      };
    }, [route.params?.personaje])
  );

  const cargarApodo = async (personajeId: string) => {
    if (!auth.currentUser) return;
    
    setLoading(true);
    try {
      const userRef = doc(db, 'usuarios', auth.currentUser.uid);
      const docSnap = await getDoc(userRef);
      
      if (docSnap.exists()) {
        const apodosData = docSnap.data()?.apodos || {};
        setApodo(apodosData[personajeId] || '');
      }
    } catch (error) {
      console.error("Error al cargar apodo:", error);
      Alert.alert("Error", "No se pudo cargar el apodo");
    } finally {
      setLoading(false);
    }
  };

  const guardarApodo = async () => {
    if (!auth.currentUser || !personaje?.id) return;
    
    setSaving(true);
    try {
      const userRef = doc(db, 'usuarios', auth.currentUser.uid);
      const docSnap = await getDoc(userRef);
      
      const apodosData = docSnap.exists() ? docSnap.data()?.apodos || {} : {};
      apodosData[personaje.id] = apodo;
      
      await setDoc(userRef, { apodos: apodosData }, { merge: true });
      Alert.alert('Éxito', 'Apodo guardado correctamente');
    } catch (error) {
      console.error("Error al guardar apodo:", error);
      Alert.alert('Error', 'No se pudo guardar el apodo');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={[globalStyles.safeContainer, isDarkMode && globalStyles.darkContainer]}>
        <ActivityIndicator size="large" color="#1976D2" />
      </SafeAreaView>
    );
  }

  if (!personaje) {
    return (
      <SafeAreaView style={[globalStyles.safeContainer, isDarkMode && globalStyles.darkContainer]}>
        <Text style={[globalStyles.detallesName, isDarkMode && globalStyles.darkText]}>
          Personaje no disponible
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[globalStyles.safeContainer, isDarkMode && globalStyles.darkContainer]}>
      <View style={[globalStyles.container, isDarkMode && globalStyles.darkContainer]}>
        <Image 
          source={{ uri: personaje?.image || '' }} 
          style={globalStyles.detallesImage} 
        />

        <Text style={[globalStyles.detallesName, isDarkMode && globalStyles.darkText]}>
          {apodo || personaje.name || 'Sin nombre'}
        </Text>

        <TextInput
          style={[
            styles.input, 
            isDarkMode && styles.darkInput,
            isDarkMode && globalStyles.darkText
          ]}
          placeholder="Agregar un apodo..."
          placeholderTextColor={isDarkMode ? '#aaa' : '#888'}
          value={apodo}
          onChangeText={setApodo}
        />

        <TouchableOpacity 
          style={[
            styles.saveButton,
            saving && styles.disabledButton
          ]} 
          onPress={guardarApodo}
          disabled={saving}
        >
          {saving ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.saveButtonText}>
              {apodo ? '💾 Guardar apodo' : '✏️ Crear apodo'}
            </Text>
          )}
        </TouchableOpacity>

        <Text style={[globalStyles.detallesPeliculas, isDarkMode && globalStyles.darkText]}>
          {personaje?.peliculas || 'Sin películas'}
        </Text>
        <Text style={[globalStyles.detallesDescription, isDarkMode && globalStyles.darkText]}>
          {personaje?.description || 'Sin descripción'}
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginVertical: 10,
    fontSize: 16,
    width: '80%',
    backgroundColor: '#fff',
    alignSelf:'center'
  },
  darkInput: {
    borderColor: '#555',
    backgroundColor: '#333',
    color: '#fff',
  },
  saveButton: {
    marginTop: 15,
    backgroundColor: '#1976D2',
    padding: 12,
    borderRadius: 5,
    alignItems: 'center',
    width: "85%",
    alignSelf: 'center'
  },
  disabledButton: {
    backgroundColor: '#83b4e8',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default DetallesScreen;