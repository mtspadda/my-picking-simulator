import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          title: "Warehouse Picks",
          tabBarIcon: ({ color }) => null, // Add icon if you want
        }}
      />
    </Tabs>
  );
}
