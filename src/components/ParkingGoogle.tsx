import Linking from "expo-linking";
import { Pressable, StyleSheet, Text, View } from "react-native";

type Props = {
  latitude: number;
  longitude: number;
  note: string;
};

export default function ParkingMap({ latitude, longitude }: Props) {
  const url = `https://www.google.com/maps?q=${latitude},${longitude}`;
  return (
    <View style={styles.box}>
      <Pressable onPress={() => Linking.openURL(url)}>
        <Text>Open in Google Maps</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    marginTop: 16,
    padding: 16,
  },
});
