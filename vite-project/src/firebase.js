import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
 apiKey: "AIzaSyBnj8z_i0_AAZYW2-K-HRALuA1ctNxZXIw",
  authDomain: "login-signup-auth-db.firebaseapp.com",
  projectId: "login-signup-auth-db",
  storageBucket: "login-signup-auth-db.firebasestorage.app",
  messagingSenderId: "677940677880",
  appId: "1:677940677880:web:fc8de9a1329448aca1bf0d"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
