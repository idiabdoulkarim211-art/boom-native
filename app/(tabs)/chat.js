import React, { useState } from "react";
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet, Image } from "react-native";
import { router } from "expo-router";

const CHATS = [
  { id: "1", name: "Lea Martin", last: "Tu as vu la story ? 🔥", time: "09:41", unread: 2, online: true, av: "https://i.pravatar.cc/150?img=5" },
  { id: "2", name: "Hugo Bernard", last: "On se retrouve ce soir ?", time: "09:12", unread: 1, online: false, av: "https://i.pravatar.cc/150?img=33" },
  { id: "3", name: "Groupe Boom Crew", last: "Maya: C'est dingue ce design !", time: "08:57", unread: 5, online: false, av: "https://i.pravatar.cc/150?img=12" },
  { id: "4", name: "Maya L.", last: "Merci 🙏", time: "Hier", unread: 0, online: true, av: "https://i.pravatar.cc/150?img=9" },
];

export default function Chat() {
  const [q, setQ] = useState("");
  const data = CHATS.filter((c) => c.name.toLowerCase().includes(q.toLowerCase()));

  return (
    <View style={styles.root}>
      <View style={styles.head}>
        <Text style={styles.title}>Discussion</Text>
        <Text style={styles.logo}>⚡BOOM</Text>
      </View>
      <TextInput style={styles.search} placeholder="Rechercher une conversation..." placeholderTextColor="#666" value={q} onChangeText={setQ} />
      <FlatList
        data={data}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.row} onPress={() => router.push(`/chat/${item.id}`)}>
            <View>
              <Image source={{ uri: item.av }} style={styles.av} />
              {item.online && <View style={styles.dot} />}
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <View style={styles.rowTop}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.time}>{item.time}</Text>
              </View>
              <Text style={styles.last} numberOfLines={1}>{item.last}</Text>
            </View>
            {item.unread > 0 && (
              <View style={styles.badge}><Text style={styles.badgeT}>{item.unread}</Text></View>
            )}
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 52 },
  head: { flexDirection: "row", justifyContent: "space-between", paddingHorizontal: 16, marginBottom: 10, alignItems: "center" },
  title: { color: "#fff", fontSize: 26, fontWeight: "900" },
  logo: { color: "#ff6a00", fontWeight: "900" },
  search: { marginHorizontal: 16, backgroundColor: "#141414", borderRadius: 12, padding: 12, color: "#fff", marginBottom: 8, borderWidth: 1, borderColor: "#2a2a2a" },
  row: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 12 },
  av: { width: 52, height: 52, borderRadius: 26 },
  dot: { position: "absolute", right: 0, bottom: 0, width: 12, height: 12, borderRadius: 6, backgroundColor: "#22c55e", borderWidth: 2, borderColor: "#0a0a0a" },
  rowTop: { flexDirection: "row", justifyContent: "space-between" },
  name: { color: "#fff", fontWeight: "700", fontSize: 15 },
  time: { color: "#666", fontSize: 12 },
  last: { color: "#a3a3a3", marginTop: 4, fontSize: 13 },
  badge: { backgroundColor: "#ff6a00", borderRadius: 10, minWidth: 20, height: 20, alignItems: "center", justifyContent: "center", paddingHorizontal: 6 },
  badgeT: { color: "#fff", fontSize: 11, fontWeight: "800" },
});
