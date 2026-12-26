import React, { useState } from "react";
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
const USERS = [
  { id: "1", name: "Lea Martin", u: "lea.martin", av: "https://i.pravatar.cc/150?img=5" },
  { id: "2", name: "Hugo Bernard", u: "hugo.rides", av: "https://i.pravatar.cc/150?img=33" },
  { id: "3", name: "Maya K.", u: "maya.k", av: "https://i.pravatar.cc/150?img=9" },
  { id: "4", name: "Noah D.", u: "noah.d", av: "https://i.pravatar.cc/150?img=15" },
];
export default function Followers() {
  const { type } = useLocalSearchParams();
  const title = type === "following" ? "Abonnements" : "Abonnes";
  const [following, setFollowing] = useState({ "1": true, "2": false, "3": true, "4": false });
  return (
    <View style={styles.root}>
      <View style={styles.top}>
        <TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.logo}>⚡</Text>
      </View>
      <FlatList
        data={USERS}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Image source={{ uri: item.av }} style={styles.av} />
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.u}>@{item.u}</Text>
            </View>
            <TouchableOpacity
              style={[styles.btn, following[item.id] && styles.btnOff]}
              onPress={() => setFollowing((f) => ({ ...f, [item.id]: !f[item.id] }))}
            >
              <Text style={styles.btnT}>{following[item.id] ? "Abonne" : "Suivre"}</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 48 },
  top: { flexDirection: "row", alignItems: "center", paddingHorizontal: 14, marginBottom: 8 },
  back: { color: "#fff", fontSize: 26, width: 36 },
  title: { color: "#fff", fontWeight: "800", flex: 1 },
  logo: { color: "#ff6a00", fontSize: 20 },
  row: { flexDirection: "row", alignItems: "center", padding: 14, gap: 12 },
  av: { width: 48, height: 48, borderRadius: 24 },
  name: { color: "#fff", fontWeight: "700" },
  u: { color: "#a3a3a3", fontSize: 12 },
  btn: { backgroundColor: "#ff6a00", borderRadius: 8, paddingHorizontal: 14, paddingVertical: 8 },
  btnOff: { backgroundColor: "#262626" },
  btnT: { color: "#fff", fontWeight: "700", fontSize: 13 },
});
