import { View, Text, StyleSheet } from "react-native";

export default function ParkingScreen() {
  return (
    <View style={styles.box}>
      <Text>Hier wird der Parkplatz angezeigt</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    padding: 16,
    justifyContent: "center",
    alignItems: "center",
  },
});
