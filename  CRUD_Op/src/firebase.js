import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Firebase configuration (KEEP AS IT IS)
const firebaseConfig = {
  apiKey: "AIzaSyAloxlMPZBoW5gC1wtVE2Xewa4qqxEeux8",
  authDomain: "reactapp-33fe8.firebaseapp.com",
  projectId: "reactapp-33fe8",
  storageBucket: "reactapp-33fe8.firebasestorage.app",
  messagingSenderId: "888109033910",
  appId: "1:888109033910:web:0934c88950fd729e703917",
  measurementId: "G-W6QQYP066R"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ THIS IS REQUIRED FOR AUTH
export const auth = getAuth(app);