import React from "react";
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
const DRAFTS = [
  { id: "1", img: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400", title: "Clip soir", date: "Aujourd'hui" },
  { id: "2", img: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400", title: "Story musique", date: "Hier" },
];
export default function Drafts() {
  return (
    <View style={styles.root}>
      <View style={styles.top}>
        <TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <Text style={styles.title}>Brouillons</Text>
        <Text style={styles.logo}>⚡</Text>
      </View>
      <FlatList
        data={DRAFTS}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ padding: 14 }}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.row} onPress={() => router.push("/create-tools/editor")}>
            <Image source={{ uri: item.img }} style={styles.thumb} />
            <View>
              <Text style={styles.name}>{item.title}</Text>
              <Text style={styles.date}>{item.date}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 48 },
  top: { flexDirection: "row", alignItems: "center", paddingHorizontal: 14 },
  back: { color: "#fff", fontSize: 26, width: 36 },
  title: { color: "#fff", fontWeight: "800", flex: 1 },
  logo: { color: "#ff6a00", fontSize: 20 },
  row: { flexDirection: "row", gap: 12, marginBottom: 14, alignItems: "center" },
  thumb: { width: 72, height: 96, borderRadius: 8, backgroundColor: "#111" },
  name: { color: "#fff", fontWeight: "700" },
  date: { color: "#a3a3a3", marginTop: 4 },
});
