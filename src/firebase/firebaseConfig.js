import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyCJ7f8lXXVjafTusjP6hLegu6e-Dvy8PME",
  authDomain: "userprofileapp-ffa7b.firebaseapp.com",
  projectId: "userprofileapp-ffa7b",
  storageBucket: "userprofileapp-ffa7b.firebasestorage.app",
  messagingSenderId: "420879716582",
  appId: "1:420879716582:web:2441ce5acbbc0769fd6b27"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const storage = getStorage(app);
