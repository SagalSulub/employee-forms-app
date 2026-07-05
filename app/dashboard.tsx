import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Dashboard() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Employee Dashboard</Text>
      <Text style={styles.text}>Welcome 👋 You are now inside the app</Text>

      <Pressable style={styles.button} onPress={() => router.push("/employee")}>
        <Text style={styles.buttonText}>Open Employee Form</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#0b1220" },
  title: { fontSize: 24, color: "white", marginBottom: 10 },
  text: { color: "#94a3b8", marginBottom: 20 },
  button: { backgroundColor: "#4f46e5", padding: 14, borderRadius: 10 },
  buttonText: { color: "white" },
});