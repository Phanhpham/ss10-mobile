import { View, Text, StyleSheet } from "react-native";

export default function B3Notifications() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Đây là màn hình Notifications</Text>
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
