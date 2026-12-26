import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
export default function MusicTags() {
  return (
    <View style={styles.root}>
      <Text style={styles.logo}>⚡ AI Musique + Hashtags</Text>
      <Text style={styles.section}>Sons suggeres</Text>
      {["Midnight Drive — NOVA", "Afro Vibes — DJ Boom", "Energy — Boom Beats"].map((s) => (
        <Text key={s} style={styles.item}>🎵 {s}</Text>
      ))}
      <Text style={styles.section}>Hashtags</Text>
      <Text style={styles.item}>#boom #viral #fyp #afro #live #nige r #abidjan</Text>
      <TouchableOpacity style={styles.btn} onPress={() => router.back()}><Text style={styles.btnT}>OK</Text></TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 52, paddingHorizontal: 16 },
  logo: { color: "#ff6a00", fontWeight: "900", fontSize: 20 },
  section: { color: "#fff", fontWeight: "800", marginTop: 20, marginBottom: 8 },
  item: { color: "#ccc", marginBottom: 8 },
  btn: { marginTop: 24, backgroundColor: "#ff6a00", borderRadius: 12, padding: 14, alignItems: "center" },
  btnT: { color: "#fff", fontWeight: "800" },
});
