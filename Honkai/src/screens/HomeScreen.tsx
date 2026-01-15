import React, { useState, useEffect } from 'react';
import {
  View, Text, TextInput, FlatList, ActivityIndicator,
  SafeAreaView, Modal, TouchableOpacity, StyleSheet, Animated, Image
} from 'react-native';
import Header from '../components/Header';
import PersonajeCard from '../components/PersonajeCard';
import { Personaje } from '../types';
import { globalStyles } from '../styles/globalStyles';
import { db, auth } from '../services/firebase-config';
import { doc, getDoc, updateDoc, setDoc } from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import personajesData from '../data/pjpeliculas.json';

const HomeScreen = ({ navigation, isDarkMode, toggleDarkMode }: any) => {
  const [personajes, setPersonajes] = useState<Personaje[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState<Personaje[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [menuVisible, setMenuVisible] = useState(false);

  const slideAnim = useState(new Animated.Value(-300))[0];

  interface sideMenuProps {
    isDarkMode: boolean;
  }

  const user = auth.currentUser;
  const ppIcon = require('../imagenes/ppIcon.png');
  const closeIcon = require('../imagenes/cross.png');
  const starIcon = require('../imagenes/star.png');
  const logOutIcon = require('../imagenes/logout.png');
  const supportIcon = require('../imagenes/email.png');

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return;

      try {
        const loadedPersonajes = personajesData.slice(0, 10);
        setPersonajes(loadedPersonajes);

        const userRef = doc(db, 'usuarios', user.uid);
        const docSnap = await getDoc(userRef);

        if (docSnap.exists()) {
          const userData = docSnap.data();
          setFavorites(userData.favoritos || []);
        } else {
          await setDoc(userRef, { favoritos: [] });
        }
      } catch (error) {
        console.error('Error cargando los datos:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  const toggleFavorite = async (personaje: Personaje) => {
    if (!user) return;

    const isFav = favorites.some(fav => fav.name === personaje.name);
    let updatedFavorites;

    if (isFav) {
      updatedFavorites = favorites.filter(fav => fav.name !== personaje.name);
    } else {
      updatedFavorites = [...favorites, personaje];
    }

    setFavorites(updatedFavorites);

    const userRef = doc(db, 'usuarios', user.uid);
    await updateDoc(userRef, { favoritos: updatedFavorites });
  };

  const loadMorePersonajes = () => {
    if (!hasMore) return;

    setLoading(true);
    const newPersonajes = personajesData.slice(page * 10, (page + 1) * 10);
    setPersonajes(prev => [...prev, ...newPersonajes]);
    setPage(prev => prev + 1);
    setHasMore(newPersonajes.length > 0);
    setLoading(false);
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigation.replace('Login');
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  };

  const toggleMenu = () => {
    const toValue = menuVisible ? -300 : 0;

    Animated.timing(slideAnim, {
      toValue,
      duration: 300,
      useNativeDriver: true,
    }).start(() => setMenuVisible(!menuVisible));
  };

  return (
    <SafeAreaView style={[globalStyles.safeContainer, isDarkMode && globalStyles.darkContainer]}>
      <Header isDarkMode={isDarkMode} />

      <TouchableOpacity style={styles.menuButton} onPress={toggleMenu}>
        <Text style={styles.menuButtonText}>☰</Text>
      </TouchableOpacity>

      <Animated.View style={[[styles.sideMenu, isDarkMode && styles.darkMenu], { transform: [{ translateX: slideAnim }] }]}>
        <TouchableOpacity style={styles.menuItem} onPress={toggleMenu}>
          <Image source={closeIcon} style={styles.menuIcon} />
          <Text style={[styles.menuItemText, isDarkMode && styles.darkMenuText]}>Cerrar menú</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('Perfil')}>
          <Image source={ppIcon} style={styles.menuIcon} />
          <Text style={[styles.menuItemText, isDarkMode && styles.darkMenuText]}>Perfil</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('Favoritos')}>
          <Image source={starIcon} style={styles.menuIcon} />
          <Text style={[styles.menuItemText, isDarkMode && styles.darkMenuText]}>Favoritos</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('Contacto')}>
          <Image source={supportIcon} style={styles.menuIcon} />
          <Text style={[styles.menuItemText, isDarkMode && styles.darkMenuText]}>Soporte</Text>
        </TouchableOpacity>

        
        <TouchableOpacity style={styles.menuItem} onPress={toggleDarkMode}>
          <Text style={[styles.menuItemText, isDarkMode && styles.darkMenuText]}>
            {isDarkMode ? '☀️ Modo Claro' : '🌙 Modo Oscuro'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={handleLogout}>
          <Image source={logOutIcon} style={styles.menuIcon} />
          <Text style={[[styles.menuItemText, isDarkMode && styles.darkMenuText], { color: 'red' }]}>Cerrar sesión</Text>
        </TouchableOpacity>
      </Animated.View>

      <View style={[globalStyles.searchContainer, isDarkMode && globalStyles.darkSearchContainer]}>
        <TextInput
          style={[globalStyles.searchInput, isDarkMode && globalStyles.darkText]}
          placeholder="Buscar personaje..."
          placeholderTextColor={isDarkMode ? '#aaa' : '#888'}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <View style={[globalStyles.container, isDarkMode && globalStyles.darkContainer]}>
        {loading ? (
          <ActivityIndicator size="large" color="#1976D2" />
        ) : (
          <FlatList
            data={personajes}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <PersonajeCard
                item={item}
                isFavorite={favorites.some(fav => fav.name === item.name)}
                onToggleFavorite={() => toggleFavorite(item)}
                onPress={() => navigation.navigate('Detalles', { personaje: item })}
              />
            )}
            onEndReached={loadMorePersonajes}
            onEndReachedThreshold={0.5}
            ListFooterComponent={loading ? <ActivityIndicator size="large" color="#1976D2" /> : null}
          />
        )}
      </View>
    </SafeAreaView>
  );
};
//'#1976D2'
const styles = StyleSheet.create({
  menuButton: {
    position: 'absolute',
    top: 15,
    right: 15,
    alignSelf: 'flex-end',
    zIndex: 1,
    backgroundColor: '#1976D2',
    padding: 10,
    borderRadius: 5,
  },
  darkMenu: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 250,
    height: '100%',
    backgroundColor: '#121212',
    zIndex: 10,
    padding: 20,
    elevation: 5,
  },
  menuButtonText: { color: '#fff', fontSize: 20 },
  sideMenu: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 250,
    height: '100%',
    backgroundColor: '#f4f4f4',
    zIndex: 10,
    padding: 20,
    elevation: 5,
  },
  menuItem: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    flexDirection: 'row'
  },
  menuItemText: { fontSize: 18, color: '#333' },
  darkMenuText: { fontSize: 18, color: '#f3f3f3' },
  menuIcon: { width: 30, height: 30, marginRight: 10 }
});

export default HomeScreen;
