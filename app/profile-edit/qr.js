import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
export default function QRCode() {
  return (
    <View style={styles.root}>
      <View style={styles.top}>
        <TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <Text style={styles.title}>QR Code profil</Text>
        <Text style={styles.logo}>⚡</Text>
      </View>
      <View style={styles.box}>
        <View style={styles.qr}>
          <Text style={{ fontSize: 80 }}>▦</Text>
          <Text style={styles.boom}>⚡BOOM</Text>
        </View>
        <Text style={styles.user}>@boom.user</Text>
        <Text style={styles.hint}>Scanne pour ouvrir mon profil</Text>
      </View>
      <TouchableOpacity style={styles.btn} onPress={() => router.back()}>
        <Text style={styles.btnT}>Partager mon QR</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 48 },
  top: { flexDirection: "row", alignItems: "center", paddingHorizontal: 14 },
  back: { color: "#fff", fontSize: 26, width: 36 },
  title: { color: "#fff", fontWeight: "800", flex: 1 },
  logo: { color: "#ff6a00", fontSize: 20 },
  box: { alignItems: "center", marginTop: 40 },
  qr: { width: 220, height: 220, backgroundColor: "#fff", borderRadius: 16, alignItems: "center", justifyContent: "center" },
  boom: { color: "#ff6a00", fontWeight: "900", marginTop: 4 },
  user: { color: "#fff", fontWeight: "800", fontSize: 18, marginTop: 16 },
  hint: { color: "#a3a3a3", marginTop: 6 },
  btn: { margin: 24, backgroundColor: "#ff6a00", borderRadius: 12, padding: 14, alignItems: "center" },
  btnT: { color: "#fff", fontWeight: "800" },
});
