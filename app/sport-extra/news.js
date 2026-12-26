import React from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
const NEWS = [
  { id: "1", t: "CAN : Niger renverse le Mali", c: "Afrique" },
  { id: "2", t: "Ligue 1 : PSG solide", c: "France" },
  { id: "3", t: "Premier League : Arsenal partage", c: "Angleterre" },
  { id: "4", t: "NBA : Lakers en forme", c: "USA" },
];
export default function SportNews() {
  return (
    <View style={styles.root}>
      <View style={styles.top}><TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <Text style={styles.title}>Actus sport monde</Text><Text style={styles.logo}>⚡</Text></View>
      <FlatList data={NEWS} keyExtractor={(i) => i.id} renderItem={({ item }) => (
        <View style={styles.card}><Text style={styles.t}>{item.t}</Text><Text style={styles.c}>{item.c}</Text></View>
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
  card: { margin: 12, padding: 14, backgroundColor: "#141414", borderRadius: 12 },
  t: { color: "#fff", fontWeight: "700" },
  c: { color: "#a3a3a3", marginTop: 6 },
});
