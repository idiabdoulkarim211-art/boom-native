import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { router } from "expo-router";

export default function Admin() {
  return (
    <View style={styles.root}>
      <TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←  Admin BOOM</Text></TouchableOpacity>
      <Text style={styles.logo}>⚡</Text>
      <View style={styles.card}><Text style={styles.n}>1 284</Text><Text style={styles.l}>Utilisateurs</Text></View>
      <View style={styles.card}><Text style={styles.n}>5 421</Text><Text style={styles.l}>Videos</Text></View>
      <View style={styles.card}><Text style={styles.n}>12</Text><Text style={styles.l}>Signalements</Text></View>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 52, paddingHorizontal: 16 },
  back: { color: "#fff", fontWeight: "700", marginBottom: 12 },
  logo: { color: "#ff6a00", fontSize: 32, marginBottom: 16 },
  card: { backgroundColor: "#141414", borderRadius: 14, padding: 18, marginBottom: 10, borderWidth: 1, borderColor: "#2a2a2a" },
  n: { color: "#ff6a00", fontSize: 28, fontWeight: "900" },
  l: { color: "#a3a3a3", marginTop: 4 },
});
