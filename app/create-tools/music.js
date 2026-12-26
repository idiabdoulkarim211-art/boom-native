import React, { useState } from "react";
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
const SONGS = [
  { id: "1", title: "Midnight Drive", artist: "NOVA", uses: "128k" },
  { id: "2", title: "Afro Vibes", artist: "DJ Boom", uses: "89k" },
  { id: "3", title: "Energy", artist: "Boom Beats", uses: "256k" },
  { id: "4", title: "Sunset Paris", artist: "Lea", uses: "45k" },
  { id: "5", title: "Skate Night", artist: "Hugo", uses: "67k" },
];
export default function Music() {
  const [q, setQ] = useState("");
  const data = SONGS.filter((s) => s.title.toLowerCase().includes(q.toLowerCase()) || s.artist.toLowerCase().includes(q.toLowerCase()));
  return (
    <View style={styles.root}>
      <View style={styles.top}>
        <TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <Text style={styles.title}>Bibliotheque musique</Text>
        <Text style={styles.logo}>⚡</Text>
      </View>
      <TextInput style={styles.search} placeholder="Chercher un son..." placeholderTextColor="#666" value={q} onChangeText={setQ} />
      <Text style={styles.section}>Trending</Text>
      <FlatList
        data={data}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.row} onPress={() => router.back()}>
            <View style={styles.disc}><Text>🎵</Text></View>
            <View style={{ flex: 1 }}>
              <Text style={styles.song}>{item.title}</Text>
              <Text style={styles.artist}>{item.artist} · {item.uses} videos</Text>
            </View>
            <Text style={styles.use}>Utiliser</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 48 },
  top: { flexDirection: "row", alignItems: "center", paddingHorizontal: 14 },
  back: { color: "#fff", fontSize: 26, width: 36 },
  title: { color: "#fff", fontWeight: "800", flex: 1, fontSize: 16 },
  logo: { color: "#ff6a00", fontSize: 20 },
  search: { margin: 14, backgroundColor: "#141414", borderRadius: 12, padding: 12, color: "#fff" },
  section: { color: "#ff6a00", fontWeight: "700", paddingHorizontal: 14, marginBottom: 8 },
  row: { flexDirection: "row", alignItems: "center", paddingHorizontal: 14, paddingVertical: 12, gap: 12 },
  disc: { width: 48, height: 48, borderRadius: 24, backgroundColor: "#1a1a1a", alignItems: "center", justifyContent: "center" },
  song: { color: "#fff", fontWeight: "700" },
  artist: { color: "#a3a3a3", fontSize: 12, marginTop: 2 },
  use: { color: "#ff6a00", fontWeight: "800" },
});
