import { Link } from "expo-router";
import { View, Text, StyleSheet, Pressable } from "react-native";

const PRODUCTS = [
  { id: 1, name: "iPhone 15 Pro" },
  { id: 2, name: "MacBook Air M3" },
  { id: 3, name: "Apple Watch Series 9" },
];

export default function ProductListScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Danh sách Sản phẩm</Text>

      {PRODUCTS.map((p) => (
        <Link key={p.id} href={`/B4/details/${p.id}`} asChild>
          <Pressable style={styles.item}>
            <Text>{p.name}</Text>
          </Pressable>
        </Link>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
  },
  title: {
    fontSize: 16,
    marginBottom: 12,
    textAlign: "center",
  },
  item: {
    backgroundColor: "#f3f4f6",
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 6,
    marginBottom: 10,
  },
});
