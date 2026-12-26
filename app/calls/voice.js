import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
export default function VoiceCall() {
  return (
    <View style={styles.root}>
      <Text style={styles.logo}>⚡BOOM</Text>
      <Image source={{ uri: "https://i.pravatar.cc/150?img=5" }} style={styles.av} />
      <Text style={styles.name}>Lea Martin</Text>
      <Text style={styles.sub}>Appel vocal · 03:21</Text>
      <View style={styles.bar}>
        <TouchableOpacity style={styles.btn}><Text style={{ fontSize: 22 }}>🎤</Text></TouchableOpacity>
        <TouchableOpacity style={[styles.btn, styles.hang]} onPress={() => router.back()}><Text style={{ fontSize: 22 }}>📞</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btn}><Text style={{ fontSize: 22 }}>🔊</Text></TouchableOpacity>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", alignItems: "center", justifyContent: "center" },
  logo: { position: "absolute", top: 52, color: "#ff6a00", fontWeight: "900", fontSize: 18 },
  av: { width: 120, height: 120, borderRadius: 60, marginBottom: 16 },
  name: { color: "#fff", fontSize: 22, fontWeight: "800" },
  sub: { color: "#a3a3a3", marginTop: 8 },
  bar: { position: "absolute", bottom: 60, flexDirection: "row", gap: 24 },
  btn: { width: 64, height: 64, borderRadius: 32, backgroundColor: "#1a1a1a", alignItems: "center", justifyContent: "center" },
  hang: { backgroundColor: "#ef4444" },
});
