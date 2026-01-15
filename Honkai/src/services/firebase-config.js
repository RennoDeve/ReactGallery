import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB9h_2LcLBIsW_iaIZVlzaUNzCqSQM0gYI",
  authDomain: "proyectopersonajes-f401b.firebaseapp.com",
  projectId: "proyectopersonajes-f401b",
  storageBucket: "proyectopersonajes-f401b.firebasestorage.app",
  messagingSenderId: "1049297449088",
  appId: "1:1049297449088:web:ec9272ca8b05c53b12b665"
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { db, auth };