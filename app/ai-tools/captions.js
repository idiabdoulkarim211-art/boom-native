import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
export default function Captions() {
  return (
    <View style={styles.root}>
      <Text style={styles.logo}>⚡ Sous-titres auto</Text>
      <Text style={styles.sub}>Generation de sous-titres pour tes videos (toutes langues)</Text>
      <View style={styles.box}><Text style={{ color: "#fff", lineHeight: 24 }}>00:00 Salut la Boom nation{"\n"}00:03 Aujourd'hui on est en live{"\n"}00:07 Abonne-toi ⚡</Text></View>
      <TouchableOpacity style={styles.btn} onPress={() => router.back()}><Text style={styles.btnT}>Appliquer</Text></TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 52, paddingHorizontal: 16 },
  logo: { color: "#ff6a00", fontWeight: "900", fontSize: 20 },
  sub: { color: "#a3a3a3", marginVertical: 12 },
  box: { backgroundColor: "#141414", borderRadius: 12, padding: 16, minHeight: 160 },
  btn: { marginTop: 16, backgroundColor: "#ff6a00", borderRadius: 12, padding: 14, alignItems: "center" },
  btnT: { color: "#fff", fontWeight: "800" },
});
