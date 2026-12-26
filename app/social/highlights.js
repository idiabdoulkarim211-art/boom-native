import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { router } from "expo-router";
const ITEMS = ["Voyage", "Sport", "Musique", "Coulisses", "Live"];
export default function Highlights() {
  return (
    <View style={styles.root}>
      <View style={styles.top}>
        <TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <Text style={styles.title}>Highlights</Text>
        <Text style={styles.logo}>⚡</Text>
      </View>
      <ScrollView contentContainerStyle={{ padding: 16, flexDirection: "row", flexWrap: "wrap", gap: 16 }}>
        <TouchableOpacity style={styles.add} onPress={() => router.push("/stories")}>
          <Text style={{ color: "#ff6a00", fontSize: 28 }}>+</Text>
          <Text style={styles.label}>Nouveau</Text>
        </TouchableOpacity>
        {ITEMS.map((h, i) => (
          <TouchableOpacity key={h} style={styles.item} onPress={() => router.push("/stories")}>
            <Image source={{ uri: `https://i.pravatar.cc/150?img=${20 + i}` }} style={styles.av} />
            <Text style={styles.label}>{h}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 48 },
  top: { flexDirection: "row", alignItems: "center", paddingHorizontal: 14 },
  back: { color: "#fff", fontSize: 26, width: 36 },
  title: { color: "#fff", fontWeight: "800", flex: 1 },
  logo: { color: "#ff6a00", fontSize: 20 },
  add: { width: 72, alignItems: "center", justifyContent: "center", height: 72, borderRadius: 36, borderWidth: 2, borderColor: "#ff6a00", borderStyle: "dashed" },
  item: { width: 72, alignItems: "center" },
  av: { width: 72, height: 72, borderRadius: 36, borderWidth: 2, borderColor: "#ff6a00" },
  label: { color: "#fff", fontSize: 11, marginTop: 6, textAlign: "center" },
});
