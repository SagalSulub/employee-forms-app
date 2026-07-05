import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { useForm } from "react-hook-form";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { z } from "zod";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export default function Login() {
  const { setValue, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = () => {
    router.replace("/dashboard");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <TextInput placeholder="Email" style={styles.input} onChangeText={(t) => setValue("email", t)} />
      {errors.email && <Text style={styles.error}>Invalid email</Text>}

      <TextInput placeholder="Password" secureTextEntry style={styles.input} onChangeText={(t) => setValue("password", t)} />
      {errors.password && <Text style={styles.error}>Min 6 characters</Text>}

      <Pressable style={styles.button} onPress={handleSubmit(onSubmit)}>
        <Text style={styles.buttonText}>Login</Text>
      </Pressable>

      <Text style={styles.link} onPress={() => router.push("/signup")}>
        Create account
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#0b1220" },
  title: { fontSize: 26, color: "white", marginBottom: 20 },
  input: { backgroundColor: "#111827", padding: 12, borderRadius: 10, marginBottom: 10, color: "white" },
  button: { backgroundColor: "#4f46e5", padding: 14, borderRadius: 10 },
  buttonText: { color: "white", textAlign: "center" },
  error: { color: "#f87171", marginBottom: 6 },
  link: { color: "#60a5fa", marginTop: 15, textAlign: "center" },
});