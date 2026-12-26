import React, { useState } from "react";
import { View, Text, Switch, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
export default function Offline() {
  const [low, setLow] = useState(true);
  const [dl, setDl] = useState(false);
  return (
    <View style={styles.root}>
      <View style={styles.top}><TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <Text style={styles.title}>Hors ligne</Text><Text style={styles.logo}>⚡</Text></View>
      <View style={styles.row}><Text style={styles.t}>Mode faible connexion</Text><Switch value={low} onValueChange={setLow} trackColor={{ true: "#ff6a00" }} /></View>
      <View style={styles.row}><Text style={styles.t}>Telechargements Wi-Fi only</Text><Switch value={dl} onValueChange={setDl} trackColor={{ true: "#ff6a00" }} /></View>
      <Text style={styles.note}>Videos enregistrees disponibles sans internet (demo UI).</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 48 },
  top: { flexDirection: "row", alignItems: "center", paddingHorizontal: 14 },
  back: { color: "#fff", fontSize: 26, width: 36 },
  title: { color: "#fff", fontWeight: "800", flex: 1 },
  logo: { color: "#ff6a00", fontSize: 20 },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 16, borderBottomWidth: 1, borderBottomColor: "#1a1a1a" },
  t: { color: "#fff", fontWeight: "600" },
  note: { color: "#a3a3a3", padding: 16 },
});
