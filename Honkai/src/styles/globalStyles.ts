import { StatusBar, StyleSheet } from 'react-native';

export const globalStyles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  darkContainer: {
    backgroundColor: '#121212',
  },
  container: { flex: 1, backgroundColor: '#fff' },
  searchContainer: {
    padding: 10,
    backgroundColor: '#fff',
  },
  darkSearchContainer: {
    backgroundColor: '#333',
  },
  searchInput: {
    height: 50,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    color: '#000',
  },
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
  detallesImage: { width: 150, height: 150, borderRadius: 10, alignSelf: 'center', marginTop: 20 },
  detallesName: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginTop: 10 },
  detallesPeliculas: { fontSize: 18, textAlign: 'center', marginTop: 5, color: 'blue' },
  detallesDescription: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 10,
    paddingHorizontal: 20,
    color: 'gray',
  },
  aside: {
    position: 'absolute',
    right: 10,
    top: 70,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 2,
    elevation: 5,
  },
  darkAside: {
    backgroundColor: '#333',
  },
  asideButton: {
    padding: 10,
  },
  asideButtonText: {
    fontSize: 16,
    color: '#000',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: '80%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
  },
  darkModalContent: {
    backgroundColor: '#333',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  favoriteItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  closeButton: {
    marginTop: 10,
    backgroundColor: '#1976D2',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#fff',
    fontSize: 16,
  },
  apodoInput: {
    height: 40,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginTop: 10,
    color: '#000',
  },
  apodoText: {
    fontSize: 16,
    marginTop: 5,
    textAlign: 'center',
  },
  darkText: {
    color: '#fff',
  },
});