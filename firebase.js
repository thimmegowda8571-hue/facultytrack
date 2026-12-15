
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";

import {
    getAuth,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

import {
    getFirestore,
    doc,
    getDoc,
    collection,
    addDoc,
    setDoc,
    query,
    where,
    getDocs,
    onSnapshot,
    serverTimestamp,
    updateDoc,
    deleteDoc,
    writeBatch
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBinwKaCzUnXVwCR5Xqre84JN0vpJ7wwMQ",
    authDomain: "faculty-track-57ede.firebaseapp.com",
    projectId: "faculty-track-57ede",
    appId: "1:105886762179:web:ba518fbbf40714fe544e76"
};

// Initialize Firebase only once
const app = initializeApp(firebaseConfig);

// Initialize Authentication
const auth = getAuth(app);

// Initialize Firestore
const db = getFirestore(app);

// Export Firebase functions
export {
    auth,
    db,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    doc,
    getDoc,
    collection,
    addDoc,
    setDoc,
    query,
    where,
    getDocs,
    onSnapshot,
    serverTimestamp,
    updateDoc,
    deleteDoc,
    writeBatch
};
