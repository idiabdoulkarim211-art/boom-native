import React from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
const DATA = [
  { id: "1", name: "Mbappe", team: "PSG", g: 18 },
  { id: "2", name: "Haaland", team: "Man City", g: 17 },
  { id: "3", name: "Kane", team: "Bayern", g: 16 },
];
export default function Scorers() {
  return (
    <View style={styles.root}>
      <View style={styles.top}><TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <Text style={styles.title}>Meilleurs buteurs</Text><Text style={styles.logo}>⚡</Text></View>
      <FlatList data={DATA} keyExtractor={(i) => i.id} renderItem={({ item, index }) => (
        <View style={styles.row}><Text style={styles.rank}>{index + 1}</Text><Text style={styles.name}>{item.name}</Text><Text style={styles.team}>{item.team}</Text><Text style={styles.g}>{item.g}</Text></View>
      )} />
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 48 },
  top: { flexDirection: "row", alignItems: "center", paddingHorizontal: 14 },
  back: { color: "#fff", fontSize: 26, width: 36 },
  title: { color: "#fff", fontWeight: "800", flex: 1 },
  logo: { color: "#ff6a00", fontSize: 20 },
  row: { flexDirection: "row", alignItems: "center", padding: 14, borderBottomWidth: 1, borderBottomColor: "#1a1a1a" },
  rank: { color: "#ff6a00", fontWeight: "900", width: 28 },
  name: { color: "#fff", fontWeight: "700", flex: 1 },
  team: { color: "#a3a3a3", width: 90 },
  g: { color: "#fff", fontWeight: "900", width: 30, textAlign: "right" },
});
