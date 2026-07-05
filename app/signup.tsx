import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { useForm } from "react-hook-form";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  confirm: z.string(),
}).refine((data) => data.password === data.confirm, {
  message: "Passwords do not match",
  path: ["confirm"],
});

export default function Signup() {
  const { setValue, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = () => {
    router.replace("/dashboard");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign Up</Text>

      <TextInput placeholder="Full Name" style={styles.input} onChangeText={(t) => setValue("name", t)} />
      <TextInput placeholder="Email" style={styles.input} onChangeText={(t) => setValue("email", t)} />
      <TextInput placeholder="Password" secureTextEntry style={styles.input} onChangeText={(t) => setValue("password", t)} />
      <TextInput placeholder="Confirm Password" secureTextEntry style={styles.input} onChangeText={(t) => setValue("confirm", t)} />

      {errors.confirm && <Text style={styles.error}>Passwords must match</Text>}

      <Pressable style={styles.button} onPress={handleSubmit(onSubmit)}>
        <Text style={styles.buttonText}>Create Account</Text>
      </Pressable>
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
});