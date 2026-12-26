import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
export default function AIVoice() {
  const [on, setOn] = useState(false);
  return (
    <View style={styles.root}>
      <Text style={styles.logo}>⚡ Boom AI Vocal</Text>
      <Text style={styles.sub}>Parle en Hausa, Francais, Anglais, Arabe...</Text>
      <TouchableOpacity style={[styles.mic, on && styles.micOn]} onPress={() => setOn(!on)}>
        <Text style={{ fontSize: 48 }}>{on ? "🎙️" : "🎤"}</Text>
      </TouchableOpacity>
      <Text style={styles.hint}>{on ? "Ecoute..." : "Appuie pour parler"}</Text>
      <TouchableOpacity onPress={() => router.back()}><Text style={{ color: "#a3a3a3", marginTop: 24 }}>Fermer</Text></TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", alignItems: "center", justifyContent: "center" },
  logo: { color: "#ff6a00", fontWeight: "900", fontSize: 22, position: "absolute", top: 52 },
  sub: { color: "#a3a3a3", marginBottom: 30 },
  mic: { width: 120, height: 120, borderRadius: 60, backgroundColor: "#141414", alignItems: "center", justifyContent: "center", borderWidth: 2, borderColor: "#2a2a2a" },
  micOn: { borderColor: "#ff6a00", backgroundColor: "#1a1208" },
  hint: { color: "#fff", marginTop: 16, fontWeight: "600" },
});
