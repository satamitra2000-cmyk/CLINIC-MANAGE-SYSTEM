import { initializeApp } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyD4tolV-Cbu6ggkutyyvqVd69q3OyHxFwk",
  authDomain: "clinical-management-de94f.firebaseapp.com",
  projectId: "clinical-management-de94f",
  storageBucket: "clinical-management-de94f.firebasestorage.app",
  messagingSenderId: "237163702658",
  appId: "1:237163702658:web:469c5a5732b2b6cb41c79b"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);