import React, { useState } from "react";
import {
  View, Text, Image, TouchableOpacity, StyleSheet, Dimensions, TextInput, StatusBar,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";

const { width: W, height: H } = Dimensions.get("window");

const STORY_DATA = [
  { id: "1", user: "lea.martin", av: "https://i.pravatar.cc/150?img=5", img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1080" },
  { id: "2", user: "hugo.rides", av: "https://i.pravatar.cc/150?img=33", img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1080" },
  { id: "3", user: "maya.k", av: "https://i.pravatar.cc/150?img=9", img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1080" },
];

export default function Stories() {
  const { index: start } = useLocalSearchParams();
  const [i, setI] = useState(Number(start) || 0);
  const [liked, setLiked] = useState(false);
  const [reply, setReply] = useState("");
  const s = STORY_DATA[i] || STORY_DATA[0];

  const next = () => {
    if (i < STORY_DATA.length - 1) setI(i + 1);
    else router.back();
  };
  const prev = () => {
    if (i > 0) setI(i - 1);
    else router.back();
  };

  return (
    <View style={styles.root}>
      <StatusBar hidden />
      <Image source={{ uri: s.img }} style={styles.img} />
      <View style={styles.top}>
        <View style={styles.bars}>
          {STORY_DATA.map((_, idx) => (
            <View key={idx} style={[styles.bar, idx <= i && styles.barOn]} />
          ))}
        </View>
        <View style={styles.userRow}>
          <Image source={{ uri: s.av }} style={styles.av} />
          <Text style={styles.user}>{s.user}</Text>
          <Text style={styles.time}>2h</Text>
          <TouchableOpacity onPress={() => router.back()} style={{ marginLeft: "auto" }}>
            <Text style={styles.close}>✕</Text>
          </TouchableOpacity>
        </View>
      </View>
      <TouchableOpacity style={styles.leftZone} onPress={prev} />
      <TouchableOpacity style={styles.rightZone} onPress={next} />
      <View style={styles.bottom}>
        <TextInput
          style={styles.input}
          placeholder="Repondre a la story..."
          placeholderTextColor="#aaa"
          value={reply}
          onChangeText={setReply}
        />
        <TouchableOpacity onPress={() => setLiked(!liked)}>
          <Text style={{ fontSize: 26 }}>{liked ? "❤️" : "🤍"}</Text>
        </TouchableOpacity>
        <TouchableOpacity>
          <Text style={{ fontSize: 24 }}>📤</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#000" },
  img: { ...StyleSheet.absoluteFillObject, width: W, height: H },
  top: { position: "absolute", top: 40, left: 0, right: 0, paddingHorizontal: 10, zIndex: 5 },
  bars: { flexDirection: "row", gap: 4, marginBottom: 10 },
  bar: { flex: 1, height: 2, backgroundColor: "rgba(255,255,255,0.35)", borderRadius: 1 },
  barOn: { backgroundColor: "#ff6a00" },
  userRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  av: { width: 32, height: 32, borderRadius: 16, borderWidth: 2, borderColor: "#ff6a00" },
  user: { color: "#fff", fontWeight: "700" },
  time: { color: "#ccc", fontSize: 12 },
  close: { color: "#fff", fontSize: 22 },
  leftZone: { position: "absolute", left: 0, top: 100, bottom: 100, width: W * 0.3 },
  rightZone: { position: "absolute", right: 0, top: 100, bottom: 100, width: W * 0.7 },
  bottom: {
    position: "absolute", bottom: 30, left: 12, right: 12,
    flexDirection: "row", alignItems: "center", gap: 12, zIndex: 5,
  },
  input: {
    flex: 1, borderWidth: 1, borderColor: "rgba(255,255,255,0.4)", borderRadius: 24,
    paddingHorizontal: 16, paddingVertical: 10, color: "#fff",
  },
});
