import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
export default function CaptionHelp() {
  const [idea, setIdea] = useState("");
  const out = idea ? `🔥 ${idea} — nouvelle energie Boom ⚡ #boom #viral` : "";
  return (
    <View style={styles.root}>
      <Text style={styles.logo}>⚡ AI Legende</Text>
      <TextInput style={styles.input} placeholder="Idee de la video..." placeholderTextColor="#666" value={idea} onChangeText={setIdea} />
      <View style={styles.out}><Text style={{ color: "#fff" }}>{out || "Ta legende AI ici"}</Text></View>
      <TouchableOpacity style={styles.btn} onPress={() => router.back()}><Text style={styles.btnT}>Utiliser</Text></TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 52, paddingHorizontal: 16 },
  logo: { color: "#ff6a00", fontWeight: "900", fontSize: 20, marginBottom: 12 },
  input: { backgroundColor: "#141414", borderRadius: 12, padding: 12, color: "#fff" },
  out: { backgroundColor: "#141414", borderRadius: 12, padding: 14, marginTop: 12, minHeight: 80 },
  btn: { marginTop: 16, backgroundColor: "#ff6a00", borderRadius: 12, padding: 14, alignItems: "center" },
  btnT: { color: "#fff", fontWeight: "800" },
});
