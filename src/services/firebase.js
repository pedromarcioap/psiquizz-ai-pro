import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDLmAWFcwm3IGAHOIJA6DieV0E5wNY5Bzo",
  authDomain: "psiquizz-ai-pro.firebaseapp.com",
  projectId: "psiquizz-ai-pro",
  storageBucket: "psiquizz-ai-pro.firebasestorage.app",
  messagingSenderId: "1083017817252",
  appId: "1:1083017817252:web:6b35a982ed42667c09ca31",
  measurementId: "G-B86WKQRN2J"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
