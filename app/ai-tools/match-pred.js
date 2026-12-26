import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
export default function MatchPred() {
  return (
    <View style={styles.root}>
      <Text style={styles.logo}>⚡ AI Pronostic</Text>
      <Text style={styles.match}>Niger vs Mali</Text>
      <View style={styles.row}>
        <View style={styles.box}><Text style={styles.n}>1</Text><Text style={styles.p}>46%</Text></View>
        <View style={styles.box}><Text style={styles.n}>N</Text><Text style={styles.p}>27%</Text></View>
        <View style={styles.box}><Text style={styles.n}>2</Text><Text style={styles.p}>27%</Text></View>
      </View>
      <Text style={styles.note}>Confiance IA 72% · basee sur forme recente (demo)</Text>
      <TouchableOpacity style={styles.btn} onPress={() => router.back()}><Text style={styles.btnT}>Fermer</Text></TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 52, paddingHorizontal: 16 },
  logo: { color: "#ff6a00", fontWeight: "900", fontSize: 20 },
  match: { color: "#fff", fontWeight: "800", fontSize: 18, marginVertical: 16 },
  row: { flexDirection: "row", gap: 10 },
  box: { flex: 1, backgroundColor: "#141414", borderRadius: 12, padding: 16, alignItems: "center", borderWidth: 1, borderColor: "#ff6a00" },
  n: { color: "#fff", fontWeight: "900", fontSize: 22 },
  p: { color: "#ff6a00", marginTop: 6, fontWeight: "700" },
  note: { color: "#a3a3a3", marginTop: 16 },
  btn: { marginTop: 24, backgroundColor: "#262626", borderRadius: 12, padding: 14, alignItems: "center" },
  btnT: { color: "#fff", fontWeight: "700" },
});
