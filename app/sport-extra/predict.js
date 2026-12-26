import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
export default function Predict() {
  const [pick, setPick] = useState(null);
  return (
    <View style={styles.root}>
      <View style={styles.top}><TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <Text style={styles.title}>Pronostic 1 X 2</Text><Text style={styles.logo}>⚡</Text></View>
      <Text style={styles.match}>Niger — Mali</Text>
      <View style={styles.row}>
        {["1", "X", "2"].map((p) => (
          <TouchableOpacity key={p} style={[styles.box, pick === p && styles.on]} onPress={() => setPick(p)}>
            <Text style={styles.n}>{p}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity style={styles.btn} onPress={() => router.back()}><Text style={styles.btnT}>Valider</Text></TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 48, paddingHorizontal: 14 },
  top: { flexDirection: "row", alignItems: "center" },
  back: { color: "#fff", fontSize: 26, width: 36 },
  title: { color: "#fff", fontWeight: "800", flex: 1 },
  logo: { color: "#ff6a00", fontSize: 20 },
  match: { color: "#fff", fontWeight: "800", fontSize: 18, marginVertical: 20, textAlign: "center" },
  row: { flexDirection: "row", gap: 10 },
  box: { flex: 1, backgroundColor: "#141414", borderRadius: 12, padding: 20, alignItems: "center", borderWidth: 1, borderColor: "#2a2a2a" },
  on: { borderColor: "#ff6a00", backgroundColor: "#1a1208" },
  n: { color: "#fff", fontWeight: "900", fontSize: 24 },
  btn: { marginTop: 24, backgroundColor: "#ff6a00", borderRadius: 12, padding: 14, alignItems: "center" },
  btnT: { color: "#fff", fontWeight: "800" },
});
