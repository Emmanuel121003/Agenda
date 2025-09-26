// src/firebase.js
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyCfCGmnoAn6vAyKyJMNwu_ugcmsRschdRQ",
  authDomain: "agenda-25449.firebaseapp.com",
  databaseURL: "https://agenda-25449-default-rtdb.firebaseio.com/", // 👈 importante
  projectId: "agenda-25449",
  storageBucket: "agenda-25449.firebasestorage.app",
  messagingSenderId: "462787527255",
  appId: "1:462787527255:web:8797e839c68cb6c8e81912",
  measurementId: "G-4QYNFTY4CG"
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export { db };
