import React, { useState } from "react";
import { View, Text, Image, TextInput, FlatList, TouchableOpacity, StyleSheet, Dimensions } from "react-native";
import { router } from "expo-router";

const { width: W, height: H } = Dimensions.get("window");
const CHAT = [
  { id: "1", u: "maya", t: "Salut 🔥" },
  { id: "2", u: "hugo", t: "Trop fort !" },
  { id: "3", u: "lea", t: "Cadeau envoye" },
];

export default function Live() {
  const [msg, setMsg] = useState("");
  const [msgs, setMsgs] = useState(CHAT);
  const send = () => {
    if (!msg.trim()) return;
    setMsgs((m) => [...m, { id: String(Date.now()), u: "toi", t: msg.trim() }]);
    setMsg("");
  };
  return (
    <View style={styles.root}>
      <Image source={{ uri: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1080" }} style={styles.cam} />
      <View style={styles.top}>
        <Text style={styles.logo}>⚡BOOM</Text>
        <View style={styles.liveBadge}><Text style={styles.liveT}>● LIVE</Text></View>
        <Text style={styles.viewers}>1 284 viewers</Text>
        <TouchableOpacity onPress={() => router.back()} style={{ marginLeft: "auto" }}><Text style={styles.close}>✕</Text></TouchableOpacity>
      </View>
      <View style={styles.gifts}>
        {["🎁", "🌹", "⭐", "💎"].map((g) => (
          <TouchableOpacity key={g} style={styles.gift}><Text style={{ fontSize: 22 }}>{g}</Text></TouchableOpacity>
        ))}
        <TouchableOpacity style={styles.invite}><Text style={{ color: "#fff", fontWeight: "700", fontSize: 12 }}>Inviter</Text></TouchableOpacity>
      </View>
      <FlatList
        style={styles.chat}
        data={msgs}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <Text style={styles.chatLine}><Text style={{ color: "#ff6a00", fontWeight: "700" }}>{item.u} </Text>{item.t}</Text>
        )}
      />
      <View style={styles.bar}>
        <TextInput style={styles.input} placeholder="Commentaire live..." placeholderTextColor="#aaa" value={msg} onChangeText={setMsg} onSubmitEditing={send} />
        <TouchableOpacity style={styles.end} onPress={() => router.back()}><Text style={{ color: "#fff", fontWeight: "800" }}>Fin</Text></TouchableOpacity>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#000" },
  cam: { ...StyleSheet.absoluteFillObject, width: W, height: H },
  top: { position: "absolute", top: 48, left: 12, right: 12, flexDirection: "row", alignItems: "center", gap: 8 },
  logo: { color: "#ff6a00", fontWeight: "900" },
  liveBadge: { backgroundColor: "#ef4444", borderRadius: 4, paddingHorizontal: 8, paddingVertical: 2 },
  liveT: { color: "#fff", fontWeight: "900", fontSize: 11 },
  viewers: { color: "#fff", fontSize: 12 },
  close: { color: "#fff", fontSize: 22 },
  gifts: { position: "absolute", right: 10, top: 120, alignItems: "center", gap: 10 },
  gift: { backgroundColor: "rgba(0,0,0,0.4)", borderRadius: 20, padding: 8 },
  invite: { backgroundColor: "#ff6a00", borderRadius: 16, paddingHorizontal: 10, paddingVertical: 6, marginTop: 6 },
  chat: { position: "absolute", left: 12, right: 80, bottom: 80, maxHeight: 180 },
  chatLine: { color: "#fff", marginBottom: 6, textShadowColor: "#000", textShadowRadius: 4 },
  bar: { position: "absolute", bottom: 28, left: 12, right: 12, flexDirection: "row", gap: 8 },
  input: { flex: 1, borderWidth: 1, borderColor: "rgba(255,255,255,0.4)", borderRadius: 22, paddingHorizontal: 14, color: "#fff", paddingVertical: 10 },
  end: { backgroundColor: "#ef4444", borderRadius: 22, paddingHorizontal: 16, justifyContent: "center" },
});
