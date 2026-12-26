import React, { useState } from "react";
import { View, Text, FlatList, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
export default function PublicChat() {
  const [msgs, setMsgs] = useState([
    { id: "1", u: "Sofiane", t: "Le nouveau style Boom est ouf 🔥" },
    { id: "2", u: "Lea", t: "Qui est chaud pour un live ce soir ?" },
  ]);
  const [text, setText] = useState("");
  return (
    <View style={styles.root}>
      <View style={styles.top}>
        <TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <Text style={styles.title}>Discussion publique</Text>
        <Text style={styles.logo}>⚡</Text>
      </View>
      <FlatList data={msgs} keyExtractor={(i) => i.id} contentContainerStyle={{ padding: 14 }}
        renderItem={({ item }) => (
          <View style={styles.bubble}><Text style={styles.u}>{item.u}</Text><Text style={styles.t}>{item.t}</Text></View>
        )} />
      <View style={styles.bar}>
        <TextInput style={styles.input} placeholder="Ecrire au monde..." placeholderTextColor="#666" value={text} onChangeText={setText}
          onSubmitEditing={() => { if (!text.trim()) return; setMsgs((m) => [...m, { id: String(Date.now()), u: "Toi", t: text.trim() }]); setText(""); }} />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 48 },
  top: { flexDirection: "row", alignItems: "center", paddingHorizontal: 14 },
  back: { color: "#fff", fontSize: 26, width: 36 },
  title: { color: "#fff", fontWeight: "800", flex: 1 },
  logo: { color: "#ff6a00", fontSize: 20 },
  bubble: { backgroundColor: "#141414", borderRadius: 12, padding: 12, marginBottom: 8 },
  u: { color: "#ff6a00", fontWeight: "700", marginBottom: 4 },
  t: { color: "#fff" },
  bar: { padding: 12, borderTopWidth: 1, borderTopColor: "#1a1a1a" },
  input: { backgroundColor: "#141414", borderRadius: 22, paddingHorizontal: 14, paddingVertical: 10, color: "#fff" },
});
