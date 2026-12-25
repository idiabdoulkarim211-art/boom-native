import React, { useState } from "react";
import {
  View, Text, Image, Dimensions, StyleSheet, TouchableOpacity, FlatList,
} from "react-native";

const { height, width } = Dimensions.get("window");
const REELS = [
  {
    id: "1",
    user: "aya_nakamura",
    avatar: "https://i.pravatar.cc/150?img=5",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
    caption: "Vibes 🔥",
    likes: "12.8K",
  },
  {
    id: "2",
    user: "damso_off",
    avatar: "https://i.pravatar.cc/150?img=33",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800",
    caption: "Studio",
    likes: "45K",
  },
];

export default function Reels() {
  const [liked, setLiked] = useState({});

  return (
    <View style={{ flex: 1, backgroundColor: "#000" }}>
      <Text style={styles.title}>Reels</Text>
      <FlatList
        data={REELS}
        keyExtractor={(i) => i.id}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        snapToInterval={height}
        decelerationRate="fast"
        renderItem={({ item }) => (
          <View style={styles.reel}>
            <Image source={{ uri: item.image }} style={styles.img} />
            <View style={styles.side}>
              <TouchableOpacity onPress={() => setLiked((s) => ({ ...s, [item.id]: !s[item.id] }))}>
                <Text style={styles.sideIcon}>{liked[item.id] ? "❤️" : "🤍"}</Text>
                <Text style={styles.sideN}>{item.likes}</Text>
              </TouchableOpacity>
              <Text style={styles.sideIcon}>💬</Text>
              <Text style={styles.sideIcon}>📤</Text>
            </View>
            <View style={styles.bottom}>
              <Text style={styles.user}>{item.user}</Text>
              <Text style={styles.caption}>{item.caption}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  title: { position: "absolute", top: 50, left: 16, zIndex: 10, color: "#fff", fontSize: 20, fontWeight: "800" },
  reel: { width, height, backgroundColor: "#111" },
  img: { width: "100%", height: "100%", resizeMode: "cover" },
  side: { position: "absolute", right: 12, bottom: 140, alignItems: "center", gap: 18 },
  sideIcon: { fontSize: 28, textAlign: "center" },
  sideN: { color: "#fff", fontSize: 12, fontWeight: "600", textAlign: "center" },
  bottom: { position: "absolute", left: 12, right: 70, bottom: 100 },
  user: { color: "#fff", fontWeight: "700", fontSize: 15 },
  caption: { color: "#fff", marginTop: 4 },
});
