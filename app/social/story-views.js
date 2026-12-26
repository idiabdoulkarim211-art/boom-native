import React from "react";
import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity } from "react-native";
import { router } from "expo-router";
const VIEWS = [
  { id: "1", name: "Maya K.", time: "il y a 2 min", av: "https://i.pravatar.cc/150?img=9" },
  { id: "2", name: "Hugo L.", time: "il y a 12 min", av: "https://i.pravatar.cc/150?img=33" },
  { id: "3", name: "Lina S.", time: "il y a 1 h", av: "https://i.pravatar.cc/150?img=5" },
  { id: "4", name: "Noah D.", time: "il y a 3 h", av: "https://i.pravatar.cc/150?img=15" },
];
export default function StoryViews() {
  return (
    <View style={styles.root}>
      <View style={styles.top}>
        <TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <Text style={styles.title}>Vues de la story</Text>
        <Text style={styles.logo}>⚡</Text>
      </View>
      <Text style={styles.count}>{VIEWS.length} vues</Text>
      <FlatList
        data={VIEWS}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Image source={{ uri: item.av }} style={styles.av} />
            <View>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.time}>{item.time}</Text>
            </View>
          </View>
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
  count: { color: "#ff6a00", fontWeight: "700", padding: 14 },
  row: { flexDirection: "row", gap: 12, padding: 14, alignItems: "center" },
  av: { width: 44, height: 44, borderRadius: 22 },
  name: { color: "#fff", fontWeight: "700" },
  time: { color: "#a3a3a3", fontSize: 12 },
});
