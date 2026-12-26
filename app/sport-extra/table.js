import React from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
const ROWS = [
  { id: "1", team: "PSG", pts: 45, j: 18 },
  { id: "2", team: "Monaco", pts: 40, j: 18 },
  { id: "3", team: "Marseille", pts: 36, j: 18 },
  { id: "4", team: "Lille", pts: 34, j: 18 },
];
export default function Table() {
  return (
    <View style={styles.root}>
      <View style={styles.top}><TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <Text style={styles.title}>Classement ligue</Text><Text style={styles.logo}>⚡</Text></View>
      <View style={styles.head}><Text style={styles.h}>#</Text><Text style={[styles.h, { flex: 1 }]}>Equipe</Text><Text style={styles.h}>J</Text><Text style={styles.h}>Pts</Text></View>
      <FlatList data={ROWS} keyExtractor={(i) => i.id} renderItem={({ item, index }) => (
        <View style={styles.row}><Text style={styles.c}>{index + 1}</Text><Text style={styles.t}>{item.team}</Text><Text style={styles.n}>{item.j}</Text><Text style={styles.p}>{item.pts}</Text></View>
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
  head: { flexDirection: "row", paddingHorizontal: 14, paddingVertical: 8 },
  h: { color: "#a3a3a3", width: 36, fontWeight: "700" },
  row: { flexDirection: "row", padding: 14, borderBottomWidth: 1, borderBottomColor: "#1a1a1a", alignItems: "center" },
  c: { color: "#ff6a00", width: 36, fontWeight: "900" },
  t: { color: "#fff", flex: 1, fontWeight: "700" },
  n: { color: "#a3a3a3", width: 36, textAlign: "center" },
  p: { color: "#fff", width: 36, textAlign: "right", fontWeight: "900" },
});
