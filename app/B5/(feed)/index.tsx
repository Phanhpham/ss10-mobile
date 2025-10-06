import { Link } from "expo-router";
import { View, Text, Pressable, StyleSheet } from "react-native";

const FEEDS = [
  { id: 1, title: "Bài viết 1" },
  { id: 2, title: "Bài viết 2" },
  { id: 3, title: "Bài viết 3" },
];

export default function FeedListScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Danh sách Feed</Text>
      {FEEDS.map((f) => (
        <Link key={f.id} href={`/B5/(feed)/detail/${f.id}`} asChild>
          <Pressable style={styles.item}>
            <Text>{f.title}</Text>
          </Pressable>
        </Link>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 16 },
  title: { textAlign: "center", marginBottom: 12 },
  item: {
    backgroundColor: "#f3f4f6",
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 6,
    marginBottom: 10,
  },
});
