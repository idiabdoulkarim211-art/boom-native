import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { router } from "expo-router";

export default function Help() {
  const [msg, setMsg] = useState("");
  return (
    <View style={styles.root}>
      <TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←  Aide & Support</Text></TouchableOpacity>
      <Text style={styles.logo}>⚡ BOOM</Text>
      <Text style={styles.sub}>Decris ton probleme</Text>
      <TextInput
        style={styles.input}
        multiline
        placeholder="Ex: le bouton like ne repond pas..."
        placeholderTextColor="#666"
        value={msg}
        onChangeText={setMsg}
      />
      <TouchableOpacity
        style={styles.btn}
        onPress={() => {
          if (!msg.trim()) return Alert.alert("BOOM", "Ecris un message");
          Alert.alert("BOOM", "Message envoye au support (simulation).");
          setMsg("");
        }}
      >
        <Text style={styles.btnT}>Envoyer</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 52, paddingHorizontal: 16 },
  back: { color: "#fff", fontSize: 16, fontWeight: "700", marginBottom: 12 },
  logo: { color: "#ff6a00", fontWeight: "900", fontSize: 20 },
  sub: { color: "#a3a3a3", marginVertical: 12 },
  input: { backgroundColor: "#141414", borderRadius: 12, minHeight: 140, padding: 14, color: "#fff", textAlignVertical: "top", borderWidth: 1, borderColor: "#2a2a2a" },
  btn: { marginTop: 16, backgroundColor: "#ff6a00", borderRadius: 12, padding: 14, alignItems: "center" },
  btnT: { color: "#fff", fontWeight: "800" },
});
