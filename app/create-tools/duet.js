import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions } from "react-native";
import { router } from "expo-router";
const { width: W, height: H } = Dimensions.get("window");
export default function Duet() {
  return (
    <View style={styles.root}>
      <View style={styles.top}>
        <TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <Text style={styles.title}>Duet</Text>
        <Text style={styles.logo}>⚡</Text>
      </View>
      <View style={styles.row}>
        <Image source={{ uri: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600" }} style={styles.half} />
        <Image source={{ uri: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600" }} style={styles.half} />
      </View>
      <Text style={styles.hint}>Ta video a gauche · originale a droite</Text>
      <TouchableOpacity style={styles.btn} onPress={() => router.back()}><Text style={styles.btnT}>Publier le Duet</Text></TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 48 },
  top: { flexDirection: "row", alignItems: "center", paddingHorizontal: 14, marginBottom: 12 },
  back: { color: "#fff", fontSize: 26, width: 36 },
  title: { color: "#fff", fontWeight: "800", fontSize: 18, flex: 1 },
  logo: { color: "#ff6a00", fontSize: 20 },
  row: { flexDirection: "row", height: H * 0.55 },
  half: { width: W / 2, height: "100%", backgroundColor: "#111" },
  hint: { color: "#a3a3a3", textAlign: "center", marginTop: 12 },
  btn: { margin: 16, backgroundColor: "#ff6a00", borderRadius: 12, padding: 14, alignItems: "center" },
  btnT: { color: "#fff", fontWeight: "800" },
});
