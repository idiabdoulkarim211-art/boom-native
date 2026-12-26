import React from "react";
import { View, Text, Image, FlatList, TouchableOpacity, StyleSheet, Dimensions } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
const { width: W } = Dimensions.get("window");
const cell = (W - 4) / 3;
const IMGS = [
  "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=400",
  "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400",
  "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400",
  "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=400",
];
export default function SoundPage() {
  const { id } = useLocalSearchParams();
  return (
    <View style={styles.root}>
      <View style={styles.top}>
        <TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <Text style={styles.title}>Son original</Text>
        <Text style={styles.logo}>⚡</Text>
      </View>
      <View style={styles.card}>
        <View style={styles.disc}><Text style={{ fontSize: 28 }}>🎵</Text></View>
        <View>
          <Text style={styles.song}>Midnight Drive — NOVA</Text>
          <Text style={styles.meta}>89,2 k videos</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.btn} onPress={() => router.push("/create-tools/editor")}>
        <Text style={styles.btnT}>Utiliser ce son</Text>
      </TouchableOpacity>
      <FlatList data={IMGS.concat(IMGS)} numColumns={3} keyExtractor={(_, i) => String(i)}
        renderItem={({ item }) => <Image source={{ uri: item }} style={styles.cell} />} />
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 48 },
  top: { flexDirection: "row", alignItems: "center", paddingHorizontal: 14 },
  back: { color: "#fff", fontSize: 26, width: 36 },
  title: { color: "#fff", fontWeight: "800", flex: 1 },
  logo: { color: "#ff6a00", fontSize: 20 },
  card: { flexDirection: "row", gap: 14, padding: 16, alignItems: "center" },
  disc: { width: 64, height: 64, borderRadius: 32, backgroundColor: "#1a1a1a", alignItems: "center", justifyContent: "center" },
  song: { color: "#fff", fontWeight: "800", fontSize: 16 },
  meta: { color: "#a3a3a3", marginTop: 4 },
  btn: { marginHorizontal: 16, marginBottom: 12, backgroundColor: "#ff6a00", borderRadius: 12, padding: 12, alignItems: "center" },
  btnT: { color: "#fff", fontWeight: "800" },
  cell: { width: cell, height: cell * 1.35, margin: 0.5, backgroundColor: "#111" },
});
