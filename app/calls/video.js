import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions } from "react-native";
import { router } from "expo-router";
const { width: W, height: H } = Dimensions.get("window");
export default function VideoCall() {
  return (
    <View style={styles.root}>
      <Image source={{ uri: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800" }} style={styles.full} />
      <Image source={{ uri: "https://i.pravatar.cc/150?img=12" }} style={styles.pip} />
      <Text style={styles.logo}>⚡BOOM</Text>
      <Text style={styles.name}>Lea Martin</Text>
      <Text style={styles.time}>00:12:47</Text>
      <View style={styles.bar}>
        <TouchableOpacity style={styles.btn}><Text style={styles.ic}>🎤</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btn}><Text style={styles.ic}>🔄</Text></TouchableOpacity>
        <TouchableOpacity style={[styles.btn, styles.hang]} onPress={() => router.back()}><Text style={styles.ic}>📞</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btn}><Text style={styles.ic}>📹</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btn}><Text style={styles.ic}>⋯</Text></TouchableOpacity>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#000" },
  full: { ...StyleSheet.absoluteFillObject, width: W, height: H },
  pip: { position: "absolute", top: 60, right: 16, width: 110, height: 160, borderRadius: 12, borderWidth: 2, borderColor: "#fff" },
  logo: { position: "absolute", top: 48, left: 16, color: "#ff6a00", fontWeight: "900" },
  name: { position: "absolute", top: 52, alignSelf: "center", color: "#fff", fontWeight: "800", fontSize: 16 },
  time: { position: "absolute", top: 76, alignSelf: "center", color: "#ccc" },
  bar: { position: "absolute", bottom: 40, left: 0, right: 0, flexDirection: "row", justifyContent: "center", gap: 14 },
  btn: { width: 54, height: 54, borderRadius: 27, backgroundColor: "rgba(40,40,40,0.85)", alignItems: "center", justifyContent: "center" },
  hang: { backgroundColor: "#ef4444" },
  ic: { fontSize: 22 },
});
