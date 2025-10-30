// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDkdomRFKrpeKdpcTdHg0cHVa2SnJlfbao",
  authDomain: "todo-775b0.firebaseapp.com",
  projectId: "todo-775b0",
  storageBucket: "todo-775b0.appspot.com",
  messagingSenderId: "280422743203",
  appId: "1:280422743203:web:a39f6370f190e8b7f7d316",
  measurementId: "G-D395VXEHVV"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
