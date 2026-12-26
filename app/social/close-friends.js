import React, { useState } from "react";
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
const USERS = [
  { id: "1", name: "Maya K.", u: "maya.k", av: "https://i.pravatar.cc/150?img=9" },
  { id: "2", name: "Hugo L.", u: "hugo.l", av: "https://i.pravatar.cc/150?img=33" },
  { id: "3", name: "Lina S.", u: "lina.s", av: "https://i.pravatar.cc/150?img=5" },
  { id: "4", name: "Noah D.", u: "noah.d", av: "https://i.pravatar.cc/150?img=15" },
  { id: "5", name: "Zoe R.", u: "zoe.r", av: "https://i.pravatar.cc/150?img=10" },
];
export default function CloseFriends() {
  const [sel, setSel] = useState({ "1": true, "2": true, "3": true });
  return (
    <View style={styles.root}>
      <View style={styles.top}>
        <TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <Text style={styles.title}>Amis proches</Text>
        <Text style={styles.logo}>⚡</Text>
      </View>
      <Text style={styles.sub}>Stories visibles en priorite pour ce cercle</Text>
      <FlatList
        data={USERS}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.row} onPress={() => setSel((s) => ({ ...s, [item.id]: !s[item.id] }))}>
            <Image source={{ uri: item.av }} style={styles.av} />
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.u}>@{item.u}</Text>
            </View>
            <Text style={{ fontSize: 22 }}>{sel[item.id] ? "⭐" : "☆"}</Text>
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
  sub: { color: "#a3a3a3", padding: 14 },
  row: { flexDirection: "row", alignItems: "center", padding: 14, gap: 12 },
  av: { width: 48, height: 48, borderRadius: 24 },
  name: { color: "#fff", fontWeight: "700" },
  u: { color: "#a3a3a3", fontSize: 12 },
});
