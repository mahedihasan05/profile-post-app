import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { app } from './firebaseConfig';

const storage = getStorage(app);

export async function uploadImage(uri, folder) {
  const response = await fetch(uri);
  const blob = await response.blob();

  const fileRef = ref(storage, `${folder}/${Date.now()}.jpg`);
  await uploadBytes(fileRef, blob);

  return await getDownloadURL(fileRef);
}
