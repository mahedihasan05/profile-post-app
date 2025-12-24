import { View, TextInput, Button, Image } from 'react-native';
import { useState } from 'react';
import { pickImage } from '../utils/imagePicker';
import { uploadImage } from '../firebase/storageHelpers';
import { saveUserProfile } from '../firebase/firestoreHelpers';

export default function EditProfileScreen({ navigation }) {
  const [bio, setBio] = useState('');
  const [image, setImage] = useState(null);

  const saveProfile = async () => {
    let photoUrl = null;

    if (image) {
      photoUrl = await uploadImage(image, 'profiles/demoUser.jpg');
    }

    await saveUserProfile({
      name: 'Demo User',
      bio,
      photo: photoUrl,
    });

    navigation.goBack();
  };

  return (
    <View style={{ padding: 20 }}>
      {image && <Image source={{ uri: image }} style={{ width: 100, height: 100 }} />}

      <Button title="Pick Profile Image" onPress={async () => setImage(await pickImage())} />

      <TextInput
        placeholder="Enter bio"
        value={bio}
        onChangeText={setBio}
        style={{ borderWidth: 1, marginVertical: 10, padding: 8 }}
      />

      <Button title="Save Profile" onPress={saveProfile} />
    </View>
  );
}
