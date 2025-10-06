import { View, Text, StyleSheet } from "react-native";

export default function B2Settings() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Đây là màn hình Settings</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  text: {
    fontSize: 16,
  },
});
