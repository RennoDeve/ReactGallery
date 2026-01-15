import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

interface HeaderProps {
  isDarkMode: boolean;
}

const hsrlogo = require('../imagenes/hsr.png');

const Header = ({ isDarkMode }: HeaderProps) => (
  <View style={[styles.header, isDarkMode && styles.darkHeader]}>
    <Image source={hsrlogo} style={styles.logo} />
  </View>
);

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#FFDF00',
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  darkHeader: {
    backgroundColor: '#333',
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  darkText: {
    color: '#fff',
  },logo: { width: 200, height: 100, marginBottom: 10 },
});

export default Header;