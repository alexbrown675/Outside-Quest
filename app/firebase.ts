import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
 apiKey: "AIzaSyAKD7DC7RtlOO2z4deLemSyYr3b4rnuBW4",
  authDomain: "outside-quest.firebaseapp.com",
  projectId: "outside-quest",
  storageBucket: "outside-quest.firebasestorage.app",
  messagingSenderId: "330691824547",
  appId: "1:330691824547:web:f17402c5dd2c060a502816",
  measurementId: "G-9RT2H69D87"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);      // ✅ ADD THIS
export const storage = getStorage(app);   // ✅ ADD THIS