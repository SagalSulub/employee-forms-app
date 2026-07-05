import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2),
  position: z.string().min(2),
  department: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(10),
});

export default function Employee() {
  const { setValue, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = () => {
    alert("Employee submitted");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Employee Form</Text>

      <TextInput placeholder="Full Name" style={styles.input} onChangeText={(t) => setValue("name", t)} />
      <TextInput placeholder="Position" style={styles.input} onChangeText={(t) => setValue("position", t)} />
      <TextInput placeholder="Department" style={styles.input} onChangeText={(t) => setValue("department", t)} />
      <TextInput placeholder="Email" style={styles.input} onChangeText={(t) => setValue("email", t)} />
      <TextInput placeholder="Phone" style={styles.input} onChangeText={(t) => setValue("phone", t)} />

      <Pressable style={styles.button} onPress={handleSubmit(onSubmit)}>
        <Text style={styles.buttonText}>Submit</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: "center", backgroundColor: "#0b1220" },
  title: { fontSize: 26, color: "white", marginBottom: 20 },
  input: { backgroundColor: "#111827", padding: 12, marginBottom: 10, borderRadius: 10, color: "white" },
  button: { backgroundColor: "#22c55e", padding: 14, borderRadius: 10 },
  buttonText: { color: "white", textAlign: "center" },
});