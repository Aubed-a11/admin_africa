import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyD0ug9nGGOyVoAQ1trfqMUG0DxAmTQcR-I",
  authDomain: "africaingenierie.firebaseapp.com",
  projectId: "africaingenierie",
  storageBucket: "africaingenierie.appspot.com",
  messagingSenderId: "425979877162",
  appId: "1:425979877162:web:33181e43d1091a84153053", 
};

const app = initializeApp(firebaseConfig);

// 🔐 Authentification
export const auth = getAuth(app);

// 🗄 Base de données Firestore
export const db = getFirestore(app);

// 📦 Stockage (images, fichiers)
export const storage = getStorage(app);