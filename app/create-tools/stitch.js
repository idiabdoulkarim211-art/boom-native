import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
export default function Stitch() {
  const [sec, setSec] = useState(3);
  return (
    <View style={styles.root}>
      <View style={styles.top}>
        <TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <Text style={styles.title}>Stitch / Repondre video</Text>
        <Text style={styles.logo}>⚡</Text>
      </View>
      <Image source={{ uri: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=800" }} style={styles.preview} />
      <Text style={styles.label}>Couper les premieres secondes</Text>
      <View style={styles.secs}>
        {[1, 3, 5].map((s) => (
          <TouchableOpacity key={s} style={[styles.sec, sec === s && styles.secOn]} onPress={() => setSec(s)}>
            <Text style={{ color: "#fff", fontWeight: "700" }}>{s}s</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity style={styles.btn} onPress={() => router.back()}><Text style={styles.btnT}>Continuer ma reponse</Text></TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 48 },
  top: { flexDirection: "row", alignItems: "center", paddingHorizontal: 14 },
  back: { color: "#fff", fontSize: 26, width: 36 },
  title: { color: "#fff", fontWeight: "800", flex: 1, fontSize: 16 },
  logo: { color: "#ff6a00", fontSize: 20 },
  preview: { width: "100%", height: 280, marginTop: 12, backgroundColor: "#111" },
  label: { color: "#a3a3a3", padding: 16 },
  secs: { flexDirection: "row", gap: 10, paddingHorizontal: 16 },
  sec: { backgroundColor: "#141414", paddingHorizontal: 18, paddingVertical: 10, borderRadius: 10, borderWidth: 1, borderColor: "#2a2a2a" },
  secOn: { borderColor: "#ff6a00", backgroundColor: "#1a1208" },
  btn: { margin: 16, backgroundColor: "#ff6a00", borderRadius: 12, padding: 14, alignItems: "center" },
  btnT: { color: "#fff", fontWeight: "800" },
});
