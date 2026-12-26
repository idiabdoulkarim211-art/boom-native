import React, { useState } from "react";
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { router } from "expo-router";

const TOOLS = [
  { t: "Vocal", go: "/ai-tools/voice" },
  { t: "Traduire", go: "/ai-tools/translate" },
  { t: "Sous-titres", go: "/ai-tools/captions" },
  { t: "Legende", go: "/ai-tools/caption-help" },
  { t: "Musique #", go: "/ai-tools/music-tags" },
  { t: "Pronostic", go: "/ai-tools/match-pred" },
];

export default function AI() {
  const [msgs, setMsgs] = useState([{ id: "0", role: "ai", text: "Salut ! Boom AI ⚡ — texte ou vocal, toutes langues." }]);
  const [input, setInput] = useState("");
  const send = () => {
    if (!input.trim()) return;
    setMsgs((m) => [...m, { id: String(Date.now()), role: "user", text: input.trim() }, { id: String(Date.now() + 1), role: "ai", text: "Recu. Branche une API IA (OpenAI/Grok) pour reponses reelles." }]);
    setInput("");
  };
  return (
    <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <Text style={styles.title}>⚡ Boom AI</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tools}>
        {TOOLS.map((x) => (
          <TouchableOpacity key={x.t} style={styles.tool} onPress={() => router.push(x.go)}><Text style={styles.toolT}>{x.t}</Text></TouchableOpacity>
        ))}
      </ScrollView>
      <FlatList data={msgs} keyExtractor={(i) => i.id} contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <View style={[styles.bubble, item.role === "user" ? styles.user : styles.ai]}><Text style={styles.bt}>{item.text}</Text></View>
        )} />
      <View style={styles.bar}>
        <TextInput style={styles.input} placeholder="Ecris a Boom AI..." placeholderTextColor="#666" value={input} onChangeText={setInput} onSubmitEditing={send} />
        <TouchableOpacity style={styles.send} onPress={send}><Text style={{ color: "#fff", fontWeight: "800" }}>↑</Text></TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 52 },
  title: { color: "#ff6a00", fontSize: 24, fontWeight: "900", paddingHorizontal: 16 },
  tools: { paddingHorizontal: 12, marginTop: 10, maxHeight: 44 },
  tool: { backgroundColor: "#141414", borderRadius: 16, paddingHorizontal: 12, paddingVertical: 8, marginRight: 8, borderWidth: 1, borderColor: "#2a2a2a" },
  toolT: { color: "#fff", fontSize: 12, fontWeight: "700" },
  bubble: { maxWidth: "85%", padding: 12, borderRadius: 14, marginBottom: 10 },
  user: { alignSelf: "flex-end", backgroundColor: "#ff6a00" },
  ai: { alignSelf: "flex-start", backgroundColor: "#141414", borderWidth: 1, borderColor: "#2a2a2a" },
  bt: { color: "#fff", fontSize: 14, lineHeight: 20 },
  bar: { flexDirection: "row", padding: 12, gap: 8, borderTopWidth: 1, borderTopColor: "#2a2a2a", alignItems: "center" },
  input: { flex: 1, backgroundColor: "#141414", borderRadius: 24, paddingHorizontal: 16, paddingVertical: 12, color: "#fff" },
  send: { backgroundColor: "#ff6a00", width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" },
});
