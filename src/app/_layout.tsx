import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Parkplatz speichern" }} />
      <Stack.Screen name="parking" options={{ title: "Dein Parkplatz" }} />
    </Stack>
  );
}
