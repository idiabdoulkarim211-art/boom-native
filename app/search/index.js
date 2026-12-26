import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { router } from "expo-router";
const TABS = ["Tout", "Personnes", "Videos", "Hashtags", "Sons", "Equipes"];
export default function Search() {
  const [q, setQ] = useState("");
  const [tab, setTab] = useState("Tout");
  return (
    <View style={styles.root}>
      <View style={styles.top}>
        <TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <TextInput style={styles.input} placeholder="Rechercher sur Boom..." placeholderTextColor="#666" value={q} onChangeText={setQ} autoFocus />
        <Text style={styles.logo}>⚡</Text>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabs}>
        {TABS.map((t) => (
          <TouchableOpacity key={t} style={[styles.tab, tab === t && styles.tabOn]} onPress={() => setTab(t)}>
            <Text style={{ color: "#fff", fontWeight: "700", fontSize: 13 }}>{t}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <TouchableOpacity style={styles.row} onPress={() => router.push("/social/hashtag?tag=boom")}><Text style={styles.rowT}>#boom</Text></TouchableOpacity>
      <TouchableOpacity style={styles.row} onPress={() => router.push("/social/sound")}><Text style={styles.rowT}>🎵 Midnight Drive</Text></TouchableOpacity>
      <TouchableOpacity style={styles.row} onPress={() => router.push("/match/t1")}><Text style={styles.rowT}>⚽ Niger vs Mali</Text></TouchableOpacity>
      <TouchableOpacity style={styles.row} onPress={() => router.push("/search/history")}><Text style={[styles.rowT, { color: "#a3a3a3" }]}>Historique de recherche ›</Text></TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 48 },
  top: { flexDirection: "row", alignItems: "center", paddingHorizontal: 12, gap: 8 },
  back: { color: "#fff", fontSize: 26 },
  input: { flex: 1, backgroundColor: "#141414", borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, color: "#fff" },
  logo: { color: "#ff6a00", fontSize: 18 },
  tabs: { paddingHorizontal: 12, marginVertical: 12, maxHeight: 44 },
  tab: { backgroundColor: "#141414", borderRadius: 16, paddingHorizontal: 12, paddingVertical: 8, marginRight: 8 },
  tabOn: { backgroundColor: "#ff6a00" },
  row: { paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: "#1a1a1a" },
  rowT: { color: "#fff", fontWeight: "600" },
});
