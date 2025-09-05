import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'


const firebaseConfig = {
  apiKey: "AIzaSyDrfSC_KXlOKbhxnFFtKSFB3NkXVIjEXQw",
  authDomain: "deakin-login-f2b5d.firebaseapp.com",
  projectId: "deakin-login-f2b5d",
  storageBucket: "deakin-login-f2b5d.firebasestorage.app",
  messagingSenderId: "1035530354589",
  appId: "1:1035530354589:web:0e8b8e2a7a7fac28de7974",
  measurementId: "G-4N7BQC6MTQ"
};


const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)