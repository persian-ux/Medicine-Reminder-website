// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC3IIx7yHqFsx19V_8F7htGa9aI0SeFtSU",
  authDomain: "project-2926f.firebaseapp.com",
  projectId: "project-2926f",
  storageBucket: "project-2926f.firebasestorage.app",
  messagingSenderId: "253008225497",
  appId: "1:253008225497:web:85215489612250df39cac8"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

// Initialize Firestore Database instance
export const db = getFirestore(app);