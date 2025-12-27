import { View, TextInput, Button, Image, StyleSheet, Alert } from 'react-native';
import { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';
import { uploadImage } from '../firebase/storageHelpers';
import { pickImage } from '../utils/imagePicker';

export default function CreatePostScreen({ navigation }) {
  const [image, setImage] = useState(null);
  const [caption, setCaption] = useState('');
  const [loading, setLoading] = useState(false);

  const handlePickImage = async () => {
    const uri = await pickImage();
    if (uri) setImage(uri);
  };

  const handlePost = async () => {
    if (!image || !caption) {
      Alert.alert('Error', 'Image and caption required');
      return;
    }

    try {
      setLoading(true);

      const imageUrl = await uploadImage(image, 'posts');

      await addDoc(collection(db, 'posts'), {
        imageUrl,
        caption,
        createdAt: serverTimestamp(),
      });

      setImage(null);
      setCaption('');
      navigation.goBack();
    } catch (e) {
      Alert.alert('Upload failed', e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {image && <Image source={{ uri: image }} style={styles.image} />}
      <Button title="Pick Image" onPress={handlePickImage} />
      <TextInput
        placeholder="Caption"
        value={caption}
        onChangeText={setCaption}
        style={styles.input}
      />
      <Button title={loading ? 'Posting...' : 'Post'} onPress={handlePost} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 10 },
  image: { width: '100%', height: 200, marginBottom: 10 },
  input: {
    borderWidth: 1,
    padding: 8,
    marginVertical: 10,
  },
});
