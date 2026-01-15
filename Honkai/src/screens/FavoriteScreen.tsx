import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Personaje } from '../types';
import { globalStyles } from '../styles/globalStyles';
import { db, auth } from '../services/firebase-config';
import { doc, getDoc } from 'firebase/firestore';
import{Image} from 'react-native';

const FavoriteScreen = ({ isDarkMode }: { isDarkMode: boolean }) => {
  const navigation = useNavigation();
  const [favorites, setFavorites] = useState<Personaje[]>([]);
  const [loading, setLoading] = useState(true);

  const starIcon = require('../imagenes/star.png');

  useEffect(() => {
    const fetchFavorites = async () => {
      if (!auth.currentUser) {
        setLoading(false);
        return;
      }

      try {
        const userRef = doc(db, 'usuarios', auth.currentUser.uid);
        const docSnap = await getDoc(userRef);

        if (docSnap.exists()) {
          const userData = docSnap.data();
          setFavorites(userData.favoritos || []);
        }
      } catch (error) {
        console.error('Error al cargar favoritos:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFavorites();
  }, []);

  return (
    <View style={[globalStyles.container, isDarkMode && globalStyles.darkContainer]}>

      <View style={styles.container}>
      <Image source={starIcon} style={styles.Icon} />
      <Text style={[globalStyles.modalTitle, isDarkMode && globalStyles.darkText]}>
        Personajes Favoritos
      </Text></View>

      {loading ? (
        <ActivityIndicator size="large" color="#1976D2" />
      ) : favorites.length === 0 ? (
        <Text style={[globalStyles.apodoText, isDarkMode && globalStyles.darkText]}>
          No hay personajes favoritos aún.
        </Text>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <View style={styles.favoriteItem}>
              <Text style={[globalStyles.favoriteText, isDarkMode && globalStyles.darkText]}>
                {item.name}
              </Text>
            </View>
          )}
        />
      )}

      {/* Botón para regresar a Home */}
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backButtonText}>⬅️ Volver a Inicio</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  favoriteItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  backButton: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#1976D2',
    borderRadius: 5,
    alignItems: 'center',
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  Icon:{width: 30, height: 30, marginRight:10},
  container:{ flexDirection: 'row'}
});

export default FavoriteScreen;
