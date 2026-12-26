import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { router } from "expo-router";
const ACTIONS = [
  { t: "Reagir emoji", s: "❤️ 🔥 😂 😮 😢 👏" },
  { t: "Repondre", s: "Citer le message" },
  { t: "Transferer", s: "Vers une autre conversation" },
  { t: "Supprimer pour moi", s: "Cache de ton cote" },
  { t: "Supprimer pour tous", s: "Si < 1h" },
  { t: "Info : en ligne / vu / ecrit...", s: "Statuts presence" },
];
export default function MessageActions() {
  return (
    <View style={styles.root}>
      <Text style={styles.logo}>⚡BOOM</Text>
      <Text style={styles.title}>Actions message</Text>
      {ACTIONS.map((a) => (
        <TouchableOpacity key={a.t} style={styles.row} onPress={() => Alert.alert("BOOM", a.t)}>
          <Text style={styles.t}>{a.t}</Text>
          <Text style={styles.s}>{a.s}</Text>
        </TouchableOpacity>
      ))}
      <TouchableOpacity style={styles.btn} onPress={() => router.back()}><Text style={styles.btnT}>Fermer</Text></TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 52, paddingHorizontal: 16 },
  logo: { color: "#ff6a00", fontWeight: "900" },
  title: { color: "#fff", fontWeight: "800", fontSize: 20, marginVertical: 12 },
  row: { paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: "#1a1a1a" },
  t: { color: "#fff", fontWeight: "700" },
  s: { color: "#a3a3a3", marginTop: 4, fontSize: 12 },
  btn: { marginTop: 20, backgroundColor: "#262626", borderRadius: 12, padding: 14, alignItems: "center" },
  btnT: { color: "#fff", fontWeight: "700" },
});
