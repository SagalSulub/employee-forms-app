import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Employee Forms App</Text>
      <Text style={styles.subtitle}>Welcome</Text>

      <Pressable style={styles.button} onPress={() => router.push("/login")}>
        <Text style={styles.buttonText}>Start</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#0b1220" },
  title: { color: "white", fontSize: 26, fontWeight: "600" },
  subtitle: { color: "#94a3b8", marginTop: 6, marginBottom: 20 },
  button: { backgroundColor: "#4f46e5", padding: 14, borderRadius: 10, paddingHorizontal: 40 },
  buttonText: { color: "white" },
});