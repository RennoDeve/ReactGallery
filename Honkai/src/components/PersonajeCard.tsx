import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity, Animated, StyleSheet } from 'react-native';
import { Personaje } from '../types';

interface PersonajeCardProps {
  item: Personaje;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onPress: () => void;
}

const PersonajeCard = ({ item, isFavorite, onToggleFavorite, onPress }: PersonajeCardProps) => {
  const fadeAnim = useState(new Animated.Value(0))[0];

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  return (
    <TouchableOpacity onPress={onPress}>
      <Animated.View style={[styles.card, { opacity: fadeAnim }]}>
        <Image source={{ uri: item.image }} style={styles.image} />
        <View style={styles.textContainer}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.peliculas}>{item.peliculas}</Text>
        </View>
        <TouchableOpacity onPress={onToggleFavorite}>
          <Text style={styles.favoriteText}>{isFavorite ? '❤️' : '🤍'}</Text>
        </TouchableOpacity>
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    padding: 10,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  image: { width: 80, height: 80, borderRadius: 10, marginRight: 10 },
  textContainer: { flex: 1 },
  name: { fontSize: 20, color: 'gray', fontWeight: 'bold' },
  peliculas: { fontSize: 16, color: 'blue' },
  favoriteText: { fontSize: 24 },
});

export default PersonajeCard;