import React, { useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { LANGS } from "../../src/i18n";
export default function Language() {
  const [sel, setSel] = useState("fr");
  const choose = async (id) => {
    setSel(id);
    try { await AsyncStorage.setItem("boom-lang", id); } catch (_) {}
  };
  return (
    <View style={styles.root}>
      <View style={styles.top}><TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <Text style={styles.title}>Langues</Text><Text style={styles.logo}>⚡</Text></View>
      <FlatList data={LANGS} keyExtractor={(i) => i.id} renderItem={({ item }) => (
        <TouchableOpacity style={styles.row} onPress={() => choose(item.id)}>
          <Text style={styles.t}>{item.label}</Text>
          <Text>{sel === item.id ? "✅" : ""}</Text>
        </TouchableOpacity>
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
  row: { flexDirection: "row", justifyContent: "space-between", padding: 16, borderBottomWidth: 1, borderBottomColor: "#1a1a1a" },
  t: { color: "#fff", fontWeight: "600" },
});
