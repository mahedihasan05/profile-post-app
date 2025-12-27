import { View, Text, FlatList, Button, StyleSheet } from 'react-native';
import { useEffect, useState } from 'react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';
import PostCard from '../components/PostCard';

export default function FeedScreen({ navigation }) {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const q = query(
      collection(db, 'posts'),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, snapshot => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));
      setPosts(data);
    });

    return () => unsubscribe();
  }, []);

  return (
    <View style={styles.container}>
      {/* BUTTONS */}
      <View style={styles.topButtons}>
        <Button title="Create Post" onPress={() => navigation.navigate('CreatePost')} />
        <Button title="Profile" onPress={() => navigation.navigate('Profile')} />
      </View>

      {/* FEED */}
      {posts.length === 0 ? (
        <Text style={styles.empty}>No posts found</Text>
      ) : (
        <FlatList
          data={posts}
          keyExtractor={item => item.id}
          renderItem={({ item }) => <PostCard post={item} />}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  topButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  empty: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
  },
});
