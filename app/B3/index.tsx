import { View, Text, StyleSheet } from "react-native";

export default function B3Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Đây là màn hình Home</Text>
      <Text style={styles.hint}>
        Nhấn vào icon ≡ ở góc trên bên trái để mở menu.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    paddingHorizontal: 16,
  },
  text: {
    fontSize: 16,
    marginBottom: 8,
  },
  hint: {
    fontSize: 12,
    color: "#666",
    textAlign: "center",
  },
});
