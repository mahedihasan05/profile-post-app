import { db } from './firebaseConfig';
import { doc, setDoc, collection, addDoc } from 'firebase/firestore';

export const saveUserProfile = async (data) => {
  await setDoc(doc(db, 'users', 'demoUser'), data, { merge: true });
};

export const createPost = async (post) => {
  await addDoc(collection(db, 'posts'), post);
};
