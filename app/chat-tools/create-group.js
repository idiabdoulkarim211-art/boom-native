import React, { useState } from "react";
import { View, Text, TextInput, FlatList, Image, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
const USERS = [
  { id: "1", name: "Maya", av: "https://i.pravatar.cc/150?img=9" },
  { id: "2", name: "Hugo", av: "https://i.pravatar.cc/150?img=33" },
  { id: "3", name: "Lina", av: "https://i.pravatar.cc/150?img=5" },
  { id: "4", name: "Noah", av: "https://i.pravatar.cc/150?img=15" },
];
export default function CreateGroup() {
  const [name, setName] = useState("");
  const [sel, setSel] = useState({});
  return (
    <View style={styles.root}>
      <View style={styles.top}>
        <TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <Text style={styles.title}>Creer un groupe</Text>
        <Text style={styles.logo}>⚡</Text>
      </View>
      <TextInput style={styles.input} placeholder="Nom du groupe" placeholderTextColor="#666" value={name} onChangeText={setName} />
      <FlatList data={USERS} keyExtractor={(i) => i.id} renderItem={({ item }) => (
        <TouchableOpacity style={styles.row} onPress={() => setSel((s) => ({ ...s, [item.id]: !s[item.id] }))}>
          <Image source={{ uri: item.av }} style={styles.av} />
          <Text style={styles.name}>{item.name}</Text>
          <Text>{sel[item.id] ? "✅" : "⚪"}</Text>
        </TouchableOpacity>
      )} />
      <TouchableOpacity style={styles.btn} onPress={() => router.back()}><Text style={styles.btnT}>Creer</Text></TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 48 },
  top: { flexDirection: "row", alignItems: "center", paddingHorizontal: 14 },
  back: { color: "#fff", fontSize: 26, width: 36 },
  title: { color: "#fff", fontWeight: "800", flex: 1 },
  logo: { color: "#ff6a00", fontSize: 20 },
  input: { margin: 14, backgroundColor: "#141414", borderRadius: 12, padding: 12, color: "#fff" },
  row: { flexDirection: "row", alignItems: "center", padding: 14, gap: 12 },
  av: { width: 44, height: 44, borderRadius: 22 },
  name: { color: "#fff", flex: 1, fontWeight: "600" },
  btn: { margin: 16, backgroundColor: "#ff6a00", borderRadius: 12, padding: 14, alignItems: "center" },
  btnT: { color: "#fff", fontWeight: "800" },
});
