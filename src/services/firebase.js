// src/services/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore, doc, getDoc, setDoc } from "firebase/firestore";

// ✅ Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCOcG1arba1jhvgjEVQUKSeznbN0VeqaBA",
  authDomain: "form-25953.firebaseapp.com",
  projectId: "form-25953",
  storageBucket: "form-25953.firebasestorage.app",
  messagingSenderId: "571997217353",
  appId: "1:571997217353:web:33164a2368874c48a4d598",
  measurementId: "G-02P13NNZDC"
};

// ✅ Initialize Firebase app once
let app;
try {
  app = initializeApp(firebaseConfig);
} catch (e) {
  console.warn("Firebase already initialized or config invalid", e);
}

const db = getFirestore(app);

// ✅ Save schema to Firestore
export async function saveSchemaToFirebase(schema) {
  try {
    await setDoc(doc(db, "schemas", "active"), { schema });
  } catch (err) {
    console.error("Error saving schema:", err);
    throw err;
  }
}

// ✅ Load schema from Firestore
export async function loadSchemaFromFirebase() {
  try {
    const snap = await getDoc(doc(db, "schemas", "active"));
    return snap.exists() ? snap.data().schema : [];
  } catch (err) {
    console.error("Error loading schema:", err);
    throw err;
  }
}
