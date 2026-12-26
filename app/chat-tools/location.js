import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
export default function Location() {
  return (
    <View style={styles.root}>
      <Text style={styles.logo}>⚡BOOM</Text>
      <Text style={styles.title}>Envoyer ma position</Text>
      <View style={styles.map}><Text style={{ color: "#666" }}>Carte (GPS a brancher)</Text></View>
      <TouchableOpacity style={styles.btn} onPress={() => router.back()}><Text style={styles.btnT}>Envoyer la localisation</Text></TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 52, paddingHorizontal: 16 },
  logo: { color: "#ff6a00", fontWeight: "900" },
  title: { color: "#fff", fontWeight: "800", fontSize: 20, marginVertical: 12 },
  map: { flex: 1, backgroundColor: "#141414", borderRadius: 16, alignItems: "center", justifyContent: "center", marginVertical: 12 },
  btn: { backgroundColor: "#ff6a00", borderRadius: 12, padding: 14, alignItems: "center", marginBottom: 24 },
  btnT: { color: "#fff", fontWeight: "800" },
});
