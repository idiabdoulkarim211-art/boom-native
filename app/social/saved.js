import React, { useState } from "react";
import { View, Text, Image, FlatList, TouchableOpacity, StyleSheet, Dimensions } from "react-native";
import { router } from "expo-router";
const { width: W } = Dimensions.get("window");
const cell = (W - 4) / 3;
const TABS = ["Tout", "Collections", "Videos"];
const IMGS = [
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
  "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400",
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400",
  "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400",
];
export default function Saved() {
  const [tab, setTab] = useState("Tout");
  return (
    <View style={styles.root}>
      <View style={styles.top}>
        <TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <Text style={styles.title}>Enregistres</Text>
        <Text style={styles.logo}>⚡</Text>
      </View>
      <View style={styles.tabs}>
        {TABS.map((t) => (
          <TouchableOpacity key={t} style={[styles.tab, tab === t && styles.tabOn]} onPress={() => setTab(t)}>
            <Text style={{ color: "#fff", fontWeight: "700" }}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>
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
  tabs: { flexDirection: "row", gap: 8, padding: 12 },
  tab: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, backgroundColor: "#141414" },
  tabOn: { backgroundColor: "#ff6a00" },
  cell: { width: cell, height: cell, margin: 0.5, backgroundColor: "#111" },
});
