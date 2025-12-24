import { View, Text, Image, Button } from 'react-native';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';
import { useEffect, useState } from 'react';

export default function ProfileScreen({ navigation }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'users', 'demoUser'), (docSnap) => {
      setUser(docSnap.data());
    });
    return unsub;
  }, []);

  if (!user) return <Text>Loading...</Text>;

  return (
    <View style={{ padding: 20 }}>
      <Image source={{ uri: user.photo }} style={{ width: 100, height: 100 }} />
      <Text style={{ fontSize: 20 }}>{user.name}</Text>
      <Text>{user.bio}</Text>

      <Button title="Edit Profile" onPress={() => navigation.navigate('EditProfile')} />
    </View>
  );
}
