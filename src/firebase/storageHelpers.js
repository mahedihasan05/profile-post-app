import { storage } from './firebaseConfig';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

export const uploadImage = async (uri, path) => {
  const response = await fetch(uri);
  const blob = await response.blob();

  const imageRef = ref(storage, path);
  await uploadBytes(imageRef, blob);

  return await getDownloadURL(imageRef);
};
