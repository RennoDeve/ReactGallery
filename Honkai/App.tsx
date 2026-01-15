import React, { useState, useEffect } from 'react';
import AppNavigator from './src/navigation/AppNavigator';
import { Personaje } from './src/types'; // Importa el tipo Personaje
import { auth } from './src/services/firebase-config'; // Importa la configuración de Firebase

const App = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [favorites, setFavorites] = useState<Personaje[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        setIsLoggedIn(true);
      } else {
        setIsLoggedIn(false);
      }
    });

    return unsubscribe;
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const toggleFavorite = (personaje: Personaje) => {
    if (favorites.some(fav => fav.name === personaje.name)) {
      setFavorites(prev => prev.filter(fav => fav.name !== personaje.name));
    } else {
      setFavorites(prev => [...prev, personaje]);
    }
  };

  return (
    <AppNavigator
      isDarkMode={isDarkMode}
      toggleDarkMode={toggleDarkMode}
      favorites={favorites}
      toggleFavorite={toggleFavorite}
      isLoggedIn={isLoggedIn}
    />
  );
};

export default App;