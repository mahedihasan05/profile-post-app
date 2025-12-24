import { View, TextInput, Button, Image } from 'react-native';
import { useState } from 'react';
import { pickImage } from '../utils/imagePicker';
import { uploadImage } from '../firebase/storageHelpers';
import { createPost } from '../firebase/firestoreHelpers';
import { serverTimestamp } from 'firebase/firestore';

export default function CreatePostScreen() {
  const [image, setImage] = useState(null);
  const [caption, setCaption] = useState('');

  const submitPost = async () => {
    const imageUrl = await uploadImage(image, `posts/${Date.now()}.jpg`);

    await createPost({
      imageUrl,
      caption,
      createdAt: serverTimestamp(),
    });

    setImage(null);
    setCaption('');
  };

  return (
    <View style={{ padding: 20 }}>
      {image && <Image source={{ uri: image }} style={{ width: 200, height: 200 }} />}

      <Button title="Pick Image" onPress={async () => setImage(await pickImage())} />

      <TextInput
        placeholder="Caption"
        value={caption}
        onChangeText={setCaption}
        style={{ borderWidth: 1, marginVertical: 10, padding: 8 }}
      />

      <Button title="Post" onPress={submitPost} />
    </View>
  );
}
