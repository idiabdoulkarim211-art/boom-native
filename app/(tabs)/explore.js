import React from "react";
import { View, Text, StyleSheet, ScrollView, Image, Dimensions, TouchableOpacity } from "react-native";
import { router } from "expo-router";

const { width } = Dimensions.get("window");
const cell = (width - 6) / 3;
const IMGS = [
  "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400",
  "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400",
  "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=400",
  "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=400",
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
  "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400",
];

export default function Explore() {
  return (
    <View style={styles.root}>
      <Text style={styles.logo}>⚡ BOOM</Text>
      <TouchableOpacity onPress={() => router.push("/search")}>
        <Text style={styles.search}>🔍 Rechercher sur Boom...</Text>
      </TouchableOpacity>
      <ScrollView contentContainerStyle={styles.grid}>
        {IMGS.concat(IMGS).map((u, i) => (
          <Image key={i} source={{ uri: u }} style={styles.cell} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 48 },
  logo: { color: "#ff6a00", fontWeight: "900", fontSize: 20, paddingHorizontal: 14, marginBottom: 8 },
  search: { marginHorizontal: 14, backgroundColor: "#141414", borderRadius: 10, padding: 12, color: "#fff", marginBottom: 10 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 2 },
  cell: { width: cell, height: cell * 1.4, backgroundColor: "#111" },
});
