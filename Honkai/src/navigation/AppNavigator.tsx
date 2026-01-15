import React, { useState, useEffect } from 'react';
import { NavigationContainer, DarkTheme, DefaultTheme } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '../screens/HomeScreen';
import DetallesScreen from '../screens/DetallesScreen';
import LoginScreen from '../screens/LoginScreen';
import SingupScreen from '../screens/SingupScreen';
import FavoriteScreen from '../screens/FavoriteScreen';
import ProfileScreen from '../screens/ProfileScreen';
import ContactScreen from '../screens/ContactScreen'; 
import { Personaje } from '../types';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Stack = createStackNavigator();

interface AppNavigatorProps {
  isLoggedIn: boolean;
  favorites: Personaje[];
  toggleFavorite: (personaje: Personaje) => void;
}

const AppNavigator = ({ isLoggedIn, favorites, toggleFavorite }: AppNavigatorProps) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const loadDarkMode = async () => {
      const savedMode = await AsyncStorage.getItem('darkMode');
      if (savedMode !== null) {
        setIsDarkMode(savedMode === 'true');
      }
    };
    loadDarkMode();
  }, []);

  const toggleDarkMode = async () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    await AsyncStorage.setItem('darkMode', JSON.stringify(newMode));
  };

  return (
    <NavigationContainer theme={isDarkMode ? DarkTheme : DefaultTheme}>
      <Stack.Navigator>
        {isLoggedIn ? (
          <>
            <Stack.Screen name="Inicio">
              {(props) => (
                <HomeScreen
                  {...props}
                  isDarkMode={isDarkMode}
                  toggleDarkMode={toggleDarkMode}
                  favorites={favorites}
                  toggleFavorite={toggleFavorite}
                />
              )}
            </Stack.Screen>

            <Stack.Screen name="Favoritos">
              {(props) => (
                <FavoriteScreen
                  {...props}
                  isDarkMode={isDarkMode}
                />
              )}
            </Stack.Screen>

            <Stack.Screen name="Detalles">
              {(props) => <DetallesScreen {...props} isDarkMode={isDarkMode} />}
            </Stack.Screen>

            <Stack.Screen name="Perfil">
              {(props) => (
                <ProfileScreen
                  {...props}
                  isDarkMode={isDarkMode}
                />
              )}
            </Stack.Screen>

            <Stack.Screen name="Contacto">
              {(props) => (
                <ContactScreen
                  {...props}
                  isDarkMode={isDarkMode}
                />
              )}
            </Stack.Screen>
          </>
        ) : (
          <>
  <Stack.Screen name="SignIn">
    {(props) => <LoginScreen {...props} onLoginSuccess={() => props.navigation.replace('Inicio')} />}
  </Stack.Screen>

  <Stack.Screen name="SignUp">
    {(props) => <SingupScreen {...props} onLoginSuccess={() => props.navigation.replace('Inicio')} />}
  </Stack.Screen>
</>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;