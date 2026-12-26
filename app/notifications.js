import React from "react";
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";

const DATA = [
  { id: "1", type: "like", user: "lea.martin", av: "https://i.pravatar.cc/150?img=5", text: "a aime ta video", time: "2 min" },
  { id: "2", type: "comment", user: "hugo.rides", av: "https://i.pravatar.cc/150?img=33", text: "a commente : trop fort 🔥", time: "15 min" },
  { id: "3", type: "follow", user: "maya.k", av: "https://i.pravatar.cc/150?img=9", text: "a commence a te suivre", time: "1 h" },
  { id: "4", type: "message", user: "noah.d", av: "https://i.pravatar.cc/150?img=15", text: "t'a envoye un message", time: "3 h" },
  { id: "5", type: "goal", user: "BOOM SCORE", av: "https://i.pravatar.cc/150?img=12", text: "But ! Niger 2-1 Mali", time: "Hier" },
];

export default function Notifications() {
  return (
    <View style={styles.root}>
      <View style={styles.head}>
        <TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <Text style={styles.title}>Notifications</Text>
        <Text style={styles.logo}>⚡</Text>
      </View>
      <FlatList
        data={DATA}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Image source={{ uri: item.av }} style={styles.av} />
            <View style={{ flex: 1 }}>
              <Text style={styles.txt}>
                <Text style={{ fontWeight: "800" }}>{item.user} </Text>
                {item.text}
              </Text>
              <Text style={styles.time}>{item.time}</Text>
            </View>
            {item.type === "follow" && (
              <TouchableOpacity style={styles.follow}>
                <Text style={{ color: "#fff", fontWeight: "700", fontSize: 12 }}>Suivre</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 48 },
  head: { flexDirection: "row", alignItems: "center", paddingHorizontal: 14, marginBottom: 8 },
  back: { color: "#fff", fontSize: 26, width: 36 },
  title: { color: "#fff", fontWeight: "800", fontSize: 18, flex: 1 },
  logo: { color: "#ff6a00", fontSize: 20 },
  row: { flexDirection: "row", alignItems: "center", padding: 14, gap: 12, borderBottomWidth: 1, borderBottomColor: "#1a1a1a" },
  av: { width: 44, height: 44, borderRadius: 22 },
  txt: { color: "#fff", fontSize: 14 },
  time: { color: "#666", fontSize: 12, marginTop: 4 },
  follow: { backgroundColor: "#ff6a00", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
});
