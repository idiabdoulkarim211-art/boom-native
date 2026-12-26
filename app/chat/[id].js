import React, { useState } from "react";
import {
  View, Text, FlatList, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, Image,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";

const INIT = [
  { id: "1", me: false, text: "Salut ! Tu as vu la story ?" },
  { id: "2", me: true, text: "Oui trop bien 🔥" },
  { id: "3", me: false, text: "On se retrouve ce soir ?" },
];

export default function ChatThread() {
  const { id } = useLocalSearchParams();
  const [msgs, setMsgs] = useState(INIT);
  const [text, setText] = useState("");

  const send = () => {
    if (!text.trim()) return;
    setMsgs((m) => [...m, { id: String(Date.now()), me: true, text: text.trim() }]);
    setText("");
  };

  return (
    <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <View style={styles.head}>
        <TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <Image source={{ uri: "https://i.pravatar.cc/150?img=5" }} style={styles.av} />
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>Lea Martin</Text>
          <Text style={styles.online}>en ligne</Text>
        </View>
        <TouchableOpacity><Text style={styles.icon}>📞</Text></TouchableOpacity>
        <TouchableOpacity><Text style={styles.icon}>📹</Text></TouchableOpacity>
      </View>
      <FlatList
        data={msgs}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ padding: 14 }}
        renderItem={({ item }) => (
          <View style={[styles.bubble, item.me ? styles.me : styles.them]}>
            <Text style={styles.bt}>{item.text}</Text>
          </View>
        )}
      />
      <View style={styles.bar}>
        <TouchableOpacity><Text style={{ fontSize: 22 }}>📷</Text></TouchableOpacity>
        <TextInput
          style={styles.input}
          placeholder="Message..."
          placeholderTextColor="#666"
          value={text}
          onChangeText={setText}
          onSubmitEditing={send}
        />
        <TouchableOpacity onPress={send} style={styles.send}>
          <Text style={{ color: "#fff", fontWeight: "800" }}>↑</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 48 },
  head: { flexDirection: "row", alignItems: "center", paddingHorizontal: 12, paddingBottom: 10, borderBottomWidth: 1, borderBottomColor: "#1a1a1a", gap: 8 },
  back: { color: "#fff", fontSize: 26 },
  av: { width: 36, height: 36, borderRadius: 18 },
  name: { color: "#fff", fontWeight: "700" },
  online: { color: "#22c55e", fontSize: 11 },
  icon: { fontSize: 20, marginLeft: 10 },
  bubble: { maxWidth: "78%", padding: 12, borderRadius: 16, marginBottom: 8 },
  me: { alignSelf: "flex-end", backgroundColor: "#ff6a00" },
  them: { alignSelf: "flex-start", backgroundColor: "#1a1a1a" },
  bt: { color: "#fff", fontSize: 15 },
  bar: { flexDirection: "row", alignItems: "center", padding: 10, gap: 8, borderTopWidth: 1, borderTopColor: "#1a1a1a" },
  input: { flex: 1, backgroundColor: "#141414", borderRadius: 22, paddingHorizontal: 14, paddingVertical: 10, color: "#fff" },
  send: { backgroundColor: "#ff6a00", width: 40, height: 40, borderRadius: 20, alignItems: "center", justifyContent: "center" },
});
