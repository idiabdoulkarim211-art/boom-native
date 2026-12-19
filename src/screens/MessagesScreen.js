import React, { useState } from "react";
import {
  View, Text, Image, FlatList, TouchableOpacity, TextInput, StyleSheet, KeyboardAvoidingView, Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../theme/colors";
import { conversations, messages as allMessages } from "../data/mock";

export default function MessagesScreen() {
  const [active, setActive] = useState(null);
  const [msgs, setMsgs] = useState(allMessages);
  const [text, setText] = useState("");

  if (active) {
    const list = msgs[active.id] || [];
    const send = () => {
      if (!text.trim()) return;
      const next = { id: Date.now(), text: text.trim(), me: true };
      setMsgs((m) => ({ ...m, [active.id]: [...(m[active.id] || []), next] }));
      setText("");
    };
    return (
      <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <View style={styles.chatHeader}>
          <TouchableOpacity onPress={() => setActive(null)}>
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </TouchableOpacity>
          <Image source={{ uri: active.avatar }} style={styles.chatAv} />
          <Text style={styles.chatName}>{active.username}</Text>
        </View>
        <FlatList
          data={list}
          keyExtractor={(i) => String(i.id)}
          contentContainerStyle={{ padding: 14 }}
          renderItem={({ item }) => (
            <View style={[styles.bubble, item.me ? styles.bubbleMe : styles.bubbleThem]}>
              <Text style={{ color: "#fff" }}>{item.text}</Text>
            </View>
          )}
        />
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="Message..."
            placeholderTextColor={colors.muted}
            value={text}
            onChangeText={setText}
            onSubmitEditing={send}
          />
          <TouchableOpacity onPress={send}>
            <Ionicons name="send" size={22} color={colors.primary} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Messages</Text>
      <FlatList
        data={conversations}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.row} onPress={() => setActive(item)}>
            <Image source={{ uri: item.avatar }} style={styles.av} />
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.username}</Text>
              <Text style={styles.last} numberOfLines={1}>{item.last}</Text>
            </View>
            <View style={{ alignItems: "flex-end" }}>
              <Text style={styles.time}>{item.time}</Text>
              {item.unread > 0 && (
                <View style={styles.badge}><Text style={styles.badgeT}>{item.unread}</Text></View>
              )}
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, paddingTop: 48 },
  title: { color: colors.text, fontSize: 22, fontWeight: "800", paddingHorizontal: 16, marginBottom: 12 },
  row: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 12, gap: 12 },
  av: { width: 56, height: 56, borderRadius: 28 },
  name: { color: colors.text, fontWeight: "700", fontSize: 15 },
  last: { color: colors.muted, fontSize: 13, marginTop: 2 },
  time: { color: colors.muted, fontSize: 11 },
  badge: { backgroundColor: colors.primary, borderRadius: 10, minWidth: 20, height: 20, alignItems: "center", justifyContent: "center", marginTop: 4 },
  badgeT: { color: "#fff", fontSize: 11, fontWeight: "700" },
  chatHeader: { flexDirection: "row", alignItems: "center", padding: 12, gap: 10, borderBottomWidth: 1, borderBottomColor: colors.border },
  chatAv: { width: 36, height: 36, borderRadius: 18 },
  chatName: { color: colors.text, fontWeight: "700", fontSize: 16 },
  bubble: { maxWidth: "75%", padding: 12, borderRadius: 18, marginBottom: 8 },
  bubbleMe: { backgroundColor: colors.primary, alignSelf: "flex-end" },
  bubbleThem: { backgroundColor: "#262626", alignSelf: "flex-start" },
  inputRow: { flexDirection: "row", alignItems: "center", padding: 10, borderTopWidth: 1, borderTopColor: colors.border, gap: 10 },
  input: { flex: 1, backgroundColor: "#1a1a1a", borderRadius: 22, paddingHorizontal: 16, paddingVertical: 10, color: colors.text },
});
