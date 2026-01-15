import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Linking,
  SafeAreaView,
  ScrollView
} from 'react-native';
import { globalStyles } from '../styles/globalStyles';

interface ContactScreenProps {
  isDarkMode: boolean;
  navigation: any;
}

const ContactScreen = ({ isDarkMode, navigation }: ContactScreenProps) => {
  const handleContactPress = () => {
    const email = 'jose.rodolfo.atzin@gmail.com';
    const subject = 'Consulta desde la app Honkai';
    const body = 'Hola, me gustaría hacer la siguiente consulta:';
    
    const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    Linking.openURL(mailtoUrl).catch(err => {
      console.error('Error al abrir el cliente de email:', err);
      Alert.alert('Error', 'No se pudo abrir la aplicación de correo.');
    });
  };

  return (
    <SafeAreaView style={[globalStyles.safeContainer, isDarkMode && globalStyles.darkContainer]}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={[styles.card, isDarkMode && styles.darkCard]}>
          <Text style={[styles.header, isDarkMode && globalStyles.darkText]}>Contacto</Text>
          
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, isDarkMode && globalStyles.darkText]}>Información de Contacto</Text>
            
            <View style={styles.contactItem}>
              <Text style={[styles.contactLabel, isDarkMode && globalStyles.darkText]}>Correo:</Text>
              <Text style={[styles.contactValue, isDarkMode && globalStyles.darkText]}>jose.rodolfo.atzin@gmail.com</Text>
            </View>
            
            <View style={styles.contactItem}>
              <Text style={[styles.contactLabel, isDarkMode && globalStyles.darkText]}>Teléfono:</Text>
              <Text style={[styles.contactValue, isDarkMode && globalStyles.darkText]}>+52 1 834 225 9034</Text>
            </View>
            
            <View style={styles.contactItem}>
              <Text style={[styles.contactLabel, isDarkMode && globalStyles.darkText]}>Horario:</Text>
              <Text style={[styles.contactValue, isDarkMode && globalStyles.darkText]}>Lunes a Viernes, 9:00 - 18:00</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <TouchableOpacity 
            style={[
              styles.contactButton,
              isDarkMode && styles.darkContactButton
            ]} 
            onPress={handleContactPress}
          >
            <Text style={styles.contactButtonText}>📧 Contactar por correo</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    padding: 20,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  darkCard: {
    backgroundColor: '#1e1e1e',
    shadowColor: '#fff',
    shadowOpacity: 0.05,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'center',
    color: '#333',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
    color: '#444',
  },
  contactItem: {
    flexDirection: 'row',
    marginBottom: 12,
    alignItems: 'flex-start',
  },
  contactLabel: {
    fontSize: 16,
    fontWeight: '600',
    width: 80,
    color: '#555',
  },
  contactValue: {
    fontSize: 16,
    flex: 1,
    color: '#555',
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 24,
  },
  contactButton: {
    backgroundColor: '#1976D2',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  darkContactButton: {
    backgroundColor: '#1565C0',
  },
  contactButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 8,
  },
});

export default ContactScreen;