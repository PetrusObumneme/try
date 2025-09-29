// Import Firebase SDKs
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js";

// Your Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyA7WqN7YtyKdJ8UePtQOChJtUIm4EsfRs8",
  authDomain: "investmentapp-f832b.firebaseapp.com",
  projectId: "investmentapp-f832b",
  storageBucket: "investmentapp-f832b.firebasestorage.app",
  messagingSenderId: "503800883963",
  appId: "1:503800883963:web:fca1014b67e63accb15e5e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Auth & Firestore so we can use them in other files
export const auth = getAuth(app);
export const db = getFirestore(app);
