import React, { useState } from "react";
import { View, Text, FlatList, Image, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
const INIT = [
  { id: "1", u: "lea.martin", av: "https://i.pravatar.cc/150?img=5", t: "Trop fort 🔥", likes: 128, pinned: true },
  { id: "2", u: "hugo.rides", av: "https://i.pravatar.cc/150?img=33", t: "Le son est monstrueux", likes: 56, pinned: false },
  { id: "3", u: "maya.k", av: "https://i.pravatar.cc/150?img=9", t: "Ou c'etait filme ?", likes: 12, pinned: false },
];
export default function Comments() {
  const [list, setList] = useState(INIT);
  const [text, setText] = useState("");
  const send = () => {
    if (!text.trim()) return;
    setList((l) => [...l, { id: String(Date.now()), u: "toi", av: "https://i.pravatar.cc/150?img=12", t: text.trim(), likes: 0, pinned: false }]);
    setText("");
  };
  return (
    <View style={styles.root}>
      <View style={styles.top}>
        <Text style={styles.title}>Commentaires</Text>
        <TouchableOpacity onPress={() => router.back()}><Text style={styles.close}>✕</Text></TouchableOpacity>
      </View>
      <FlatList
        data={list}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ padding: 14 }}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Image source={{ uri: item.av }} style={styles.av} />
            <View style={{ flex: 1 }}>
              <Text style={styles.u}>{item.u} {item.pinned ? <Text style={{ color: "#ff6a00" }}>· Epingle</Text> : null}</Text>
              <Text style={styles.t}>{item.t}</Text>
              <Text style={styles.meta}>Repondre · {item.likes} J'aime</Text>
            </View>
            <Text>🤍</Text>
          </View>
        )}
      />
      <View style={styles.bar}>
        <TextInput style={styles.input} placeholder="Ajouter un commentaire..." placeholderTextColor="#666" value={text} onChangeText={setText} onSubmitEditing={send} />
        <TouchableOpacity onPress={send}><Text style={{ color: "#ff6a00", fontWeight: "800" }}>Publier</Text></TouchableOpacity>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 48 },
  top: { flexDirection: "row", justifyContent: "space-between", paddingHorizontal: 16, marginBottom: 8 },
  title: { color: "#fff", fontWeight: "800", fontSize: 18 },
  close: { color: "#fff", fontSize: 22 },
  row: { flexDirection: "row", gap: 10, marginBottom: 16 },
  av: { width: 36, height: 36, borderRadius: 18 },
  u: { color: "#a3a3a3", fontSize: 12, fontWeight: "700" },
  t: { color: "#fff", marginTop: 2 },
  meta: { color: "#666", fontSize: 11, marginTop: 4 },
  bar: { flexDirection: "row", alignItems: "center", padding: 12, borderTopWidth: 1, borderTopColor: "#1a1a1a", gap: 10 },
  input: { flex: 1, color: "#fff", backgroundColor: "#141414", borderRadius: 20, paddingHorizontal: 14, paddingVertical: 10 },
});
