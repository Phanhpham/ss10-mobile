import { Drawer } from "expo-router/drawer";
import { Ionicons } from "@expo/vector-icons";

export default function B3DrawerLayout() {
  return (
    <Drawer
      screenOptions={{
        drawerActiveTintColor: "#2e6dd8",
      }}
    >
      <Drawer.Screen
        name="index"
        options={({ navigation }: { navigation: any }) => ({
          title: "Home",
          headerLeft: () => (
            <Ionicons
              name="menu"
              size={24}
              style={{ marginLeft: 12 }}
              onPress={() => navigation.toggleDrawer()}
            />
          ),
          drawerIcon: ({ color, size }: { color: string; size: number }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        })}
      />
      <Drawer.Screen
        name="notifications"
        options={{
          title: "Notifications",
          drawerIcon: ({ color, size }: { color: string; size: number }) => (
            <Ionicons name="notifications-outline" size={size} color={color} />
          ),
        }}
      />
    </Drawer>
  );
}
