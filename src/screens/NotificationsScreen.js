import React, { useState } from "react";
import { View, Text, Image, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { colors } from "../theme/colors";
import { notifications as initial } from "../data/mock";

export default function NotificationsScreen() {
  const [list, setList] = useState(initial);
  const [followers, setFollowers] = useState(0);

  const follow = (id) => {
    setList((prev) => prev.map((n) => (n.id === id ? { ...n, following: !n.following } : n)));
    setFollowers((f) => f + 1);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Notifications</Text>
      <FlatList
        data={list}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Image source={{ uri: item.avatar }} style={styles.av} />
            <View style={{ flex: 1 }}>
              <Text style={styles.text}>
                <Text style={{ fontWeight: "700" }}>{item.user}</Text> {item.text}
              </Text>
              <Text style={styles.time}>{item.time}</Text>
            </View>
            {item.type === "follow" ? (
              <TouchableOpacity
                style={[styles.followBtn, item.following && styles.followingBtn]}
                onPress={() => follow(item.id)}
              >
                <Text style={styles.followT}>{item.following ? "Abonné" : "Suivre"}</Text>
              </TouchableOpacity>
            ) : item.postThumb ? (
              <Image source={{ uri: item.postThumb }} style={styles.thumb} />
            ) : null}
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, paddingTop: 48 },
  title: { color: colors.text, fontSize: 22, fontWeight: "800", paddingHorizontal: 16, marginBottom: 12 },
  row: { flexDirection: "row", alignItems: "center", paddingHorizontal: 16, paddingVertical: 12, gap: 12 },
  av: { width: 44, height: 44, borderRadius: 22 },
  text: { color: colors.text, fontSize: 14, lineHeight: 18 },
  time: { color: colors.muted, fontSize: 12, marginTop: 2 },
  thumb: { width: 44, height: 44, borderRadius: 6 },
  followBtn: { backgroundColor: colors.primary, paddingHorizontal: 14, paddingVertical: 6, borderRadius: 8 },
  followingBtn: { backgroundColor: "#262626" },
  followT: { color: "#fff", fontWeight: "700", fontSize: 13 },
});
