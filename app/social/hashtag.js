import React from "react";
import { View, Text, Image, FlatList, TouchableOpacity, StyleSheet, Dimensions } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
const { width: W } = Dimensions.get("window");
const cell = (W - 4) / 3;
const IMGS = [
  "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400",
  "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400",
  "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=400",
  "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=400",
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
  "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400",
];
export default function Hashtag() {
  const { tag } = useLocalSearchParams();
  const name = tag || "boom";
  return (
    <View style={styles.root}>
      <View style={styles.top}>
        <TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <Text style={styles.title}>#{name}</Text>
        <Text style={styles.logo}>⚡</Text>
      </View>
      <Text style={styles.meta}>128,4 k posts · Trending</Text>
      <FlatList
        data={IMGS.concat(IMGS)}
        numColumns={3}
        keyExtractor={(_, i) => String(i)}
        renderItem={({ item }) => <Image source={{ uri: item }} style={styles.cell} />}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 48 },
  top: { flexDirection: "row", alignItems: "center", paddingHorizontal: 14 },
  back: { color: "#fff", fontSize: 26, width: 36 },
  title: { color: "#fff", fontWeight: "800", flex: 1, fontSize: 20 },
  logo: { color: "#ff6a00", fontSize: 20 },
  meta: { color: "#a3a3a3", paddingHorizontal: 16, marginVertical: 10 },
  cell: { width: cell, height: cell * 1.35, margin: 0.5, backgroundColor: "#111" },
});
