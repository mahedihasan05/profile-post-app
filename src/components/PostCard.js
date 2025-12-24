import { View, Text, Image } from 'react-native';

export default function PostCard({ post }) {
  return (
    <View style={{ marginBottom: 20 }}>
      <Image source={{ uri: post.imageUrl }} style={{ width: '100%', height: 200 }} />
      <Text style={{ padding: 10 }}>{post.caption}</Text>
    </View>
  );
}
