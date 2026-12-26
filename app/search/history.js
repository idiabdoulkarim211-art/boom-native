import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
const H = ["#boom", "Niger Mali", "lea.martin", "Afro Vibes", "PSG"];
export default function SearchHistory() {
  return (
    <View style={styles.root}>
      <View style={styles.top}>
        <TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <Text style={styles.title}>Historique</Text>
        <Text style={styles.logo}>⚡</Text>
      </View>
      {H.map((h) => (
        <TouchableOpacity key={h} style={styles.row} onPress={() => router.back()}>
          <Text style={{ color: "#fff" }}>🕐 {h}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 48 },
  top: { flexDirection: "row", alignItems: "center", paddingHorizontal: 14 },
  back: { color: "#fff", fontSize: 26, width: 36 },
  title: { color: "#fff", fontWeight: "800", flex: 1 },
  logo: { color: "#ff6a00", fontSize: 20 },
  row: { padding: 16, borderBottomWidth: 1, borderBottomColor: "#1a1a1a" },
});
