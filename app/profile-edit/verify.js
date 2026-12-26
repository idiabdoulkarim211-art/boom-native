import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { router } from "expo-router";
export default function Verify() {
  const [why, setWhy] = useState("");
  return (
    <View style={styles.root}>
      <View style={styles.top}>
        <TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <Text style={styles.title}>Badge verifie</Text>
        <Text style={styles.logo}>⚡</Text>
      </View>
      <Text style={styles.sub}>Explique pourquoi ton compte merite le badge ✓ orange Boom</Text>
      <TextInput
        style={styles.input}
        multiline
        placeholder="Createur, media, marque..."
        placeholderTextColor="#666"
        value={why}
        onChangeText={setWhy}
      />
      <TouchableOpacity
        style={styles.btn}
        onPress={() => {
          if (!why.trim()) return Alert.alert("BOOM", "Remplis le formulaire");
          Alert.alert("BOOM", "Demande envoyee. Reponse sous quelques jours.");
          router.back();
        }}
      >
        <Text style={styles.btnT}>Demander la verification</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 48, paddingHorizontal: 14 },
  top: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  back: { color: "#fff", fontSize: 26, width: 36 },
  title: { color: "#fff", fontWeight: "800", flex: 1 },
  logo: { color: "#ff6a00", fontSize: 20 },
  sub: { color: "#a3a3a3", marginBottom: 12 },
  input: { backgroundColor: "#141414", borderRadius: 12, minHeight: 120, padding: 14, color: "#fff", textAlignVertical: "top", borderWidth: 1, borderColor: "#2a2a2a" },
  btn: { marginTop: 16, backgroundColor: "#ff6a00", borderRadius: 12, padding: 14, alignItems: "center" },
  btnT: { color: "#fff", fontWeight: "800" },
});
