import React, { useState, useRef } from "react";
import { View, Text, Image, FlatList, TouchableOpacity, StyleSheet, Dimensions } from "react-native";
import { router } from "expo-router";
const { width: W } = Dimensions.get("window");
const PHOTOS = [
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
  "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800",
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800",
];
export default function Carousel() {
  const [i, setI] = useState(0);
  return (
    <View style={styles.root}>
      <View style={styles.top}>
        <TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <Text style={styles.title}>Carousel</Text>
        <Text style={styles.count}>{i + 1}/{PHOTOS.length}</Text>
      </View>
      <FlatList
        data={PHOTOS}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => setI(Math.round(e.nativeEvent.contentOffset.x / W))}
        keyExtractor={(_, idx) => String(idx)}
        renderItem={({ item }) => <Image source={{ uri: item }} style={styles.img} />}
      />
      <View style={styles.dots}>
        {PHOTOS.map((_, idx) => <View key={idx} style={[styles.dot, idx === i && styles.dotOn]} />)}
      </View>
      <TouchableOpacity style={styles.btn} onPress={() => router.back()}><Text style={styles.btnT}>Publier le post</Text></TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 48 },
  top: { flexDirection: "row", alignItems: "center", paddingHorizontal: 14, marginBottom: 8 },
  back: { color: "#fff", fontSize: 26, width: 36 },
  title: { color: "#fff", fontWeight: "800", flex: 1 },
  count: { color: "#ff6a00", fontWeight: "800" },
  img: { width: W, height: W, backgroundColor: "#111" },
  dots: { flexDirection: "row", justifyContent: "center", gap: 6, marginTop: 12 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#444" },
  dotOn: { backgroundColor: "#ff6a00", width: 16 },
  btn: { margin: 16, backgroundColor: "#ff6a00", borderRadius: 12, padding: 14, alignItems: "center" },
  btnT: { color: "#fff", fontWeight: "800" },
});
