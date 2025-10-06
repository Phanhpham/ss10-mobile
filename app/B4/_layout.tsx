import { Stack } from "expo-router";

export default function B4Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Danh sách Sản phẩm" }} />
      <Stack.Screen
        name="details/[id]"
        options={{ title: "Chi tiết Sản phẩm" }}
      />
    </Stack>
  );
}
