import { View, Text, StyleSheet } from "react-native";

export default function B2Profile() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Đây là màn hình Profile</Text>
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
