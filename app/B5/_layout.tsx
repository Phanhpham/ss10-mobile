import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function B5TabsLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: "#2e6dd8" }}>
      <Tabs.Screen
        name="(feed)"
        options={{
          title: "Feed",
          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <Ionicons name="list-outline" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="messages"
        options={{
          title: "Messages",
          tabBarIcon: ({ color, size }: { color: string; size: number }) => (
            <Ionicons
              name="chatbubble-ellipses-outline"
              color={color}
              size={size}
            />
          ),
        }}
      />
    </Tabs>
  );
}
