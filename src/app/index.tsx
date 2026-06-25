import AsyncStorage from "@react-native-async-storage/async-storage";
import Location from "expo-location";
import { useEffect, useState } from "react";
import { Alert, View, Text, StyleSheet, Pressable } from "react-native";
import { useRouter } from "expo-router";

type Parkplatz = {
  latitude: number;
  longitude: number;
  note: string;
};

const PARKPLATZ_KEY = "parkplatz";

export default function App() {
  const router = useRouter();
  const [parkplatz, setParkplatz] = useState<Parkplatz | null>(null);
  const [note, setNote] = useState("");

  useEffect(() => {
    AsyncStorage.getItem(PARKPLATZ_KEY).then((value) => {
      if (value) {
        setParkplatz(JSON.parse(value));
      }
    });
  }, []);

  async function saveParkplatz() {
    const position = await Location.getCurrentPositionAsync({});

    const newParkplatz = {
      latitude: position.coords.latitude,
      longitude: position.coords.longitude,
      note: note,
    };

    setParkplatz(newParkplatz);
    await AsyncStorage.setItem(PARKPLATZ_KEY, JSON.stringify(newParkplatz));
  }

  function löschenParkplatz() {
    Alert.alert("Möchtest du den Parkplatz löschen?", "", [
      { text: "Abbrechen" },
      {
        text: "Löschen",
        onPress: async () => {
          await AsyncStorage.removeItem(PARKPLATZ_KEY);
          setParkplatz(null);
        },
      },
    ]);
  }

  function deinenParkplatzAnzeigen() {
    if (!parkplatz) {
      Alert.alert(
        "Kein Parkplatz",
        "Es wurde noch kein Parkplatz gespeichert.",
      );
      return;
    }

    Alert.alert("Dein Parkplatz");
  }

  return (
    <View style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.title}>Wo steht mein Auto?</Text>
      </View>

      <View style={styles.emptyBox}>
        <Text style={styles.emptyTitle}>Noch kein Parkplatz</Text>
        <Text style={styles.info}>
          Speichere deinen Standort, bevor du gehst.
        </Text>
      </View>

      <Pressable style={styles.button} onPress={saveParkplatz}>
        <Text style={styles.buttonText}>Parkplatz speichern</Text>
      </Pressable>

      <Pressable style={styles.button} onPress={() => router.push("/parking")}>
        <Text style={styles.buttonText}>Deinen Parkplatz anzeigen</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  header: {
    backgroundColor: "red",
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 25,
    marginBottom: 20,
  },
  container: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    color: "white",
  },
  button: {
    backgroundColor: "red",
    padding: 14,
    borderRadius: 30,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 8,
  },
  info: {
    marginTop: 8,
    fontSize: 14,
    color: "#555",
    textAlign: "center",
    borderRadius: 12,
  },
  emptyBox: {
    alignItems: "center",
    padding: 20,
    marginTop: 20,
    backgroundColor: "#f0f0f0",
    borderRadius: 12,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 16,
  },
});
