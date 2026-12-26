import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { router } from "expo-router";

const ACTIONS = [
  { id: "video", icon: "🎬", title: "Video", sub: "Filmer ou importer", go: "/create-tools/camera-real" },
  { id: "photo", icon: "📷", title: "Photo", sub: "Galerie", go: "/create-tools/carousel" },
  { id: "carousel", icon: "🖼️", title: "Carousel", sub: "Plusieurs photos", go: "/create-tools/carousel" },
  { id: "story", icon: "⭕", title: "Story", sub: "24 heures", go: "/stories" },
  { id: "live", icon: "🔴", title: "Live", sub: "En direct", go: "/live" },
  { id: "duet", icon: "👯", title: "Duet", sub: "Cote a cote", go: "/create-tools/duet" },
  { id: "stitch", icon: "✂️", title: "Stitch", sub: "Repondre video", go: "/create-tools/stitch" },
  { id: "music", icon: "🎵", title: "Musique", sub: "Sons trending", go: "/create-tools/music" },
];

export default function Create() {
  return (
    <View style={styles.root}>
      <Text style={styles.logo}>⚡ BOOM</Text>
      <Text style={styles.title}>Creer</Text>
      <Text style={styles.sub}>Camera · effets · musique · Live · Duet</Text>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <View style={styles.grid}>
          {ACTIONS.map((a) => (
            <TouchableOpacity key={a.id} style={styles.card} onPress={() => router.push(a.go)}>
              <Text style={styles.icon}>{a.icon}</Text>
              <Text style={styles.ct}>{a.title}</Text>
              <Text style={styles.cs}>{a.sub}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <TouchableOpacity style={styles.btn} onPress={() => router.push("/social/drafts")}>
          <Text style={styles.btnT}>Mes brouillons</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 52 },
  logo: { color: "#ff6a00", fontWeight: "900", paddingHorizontal: 16, fontSize: 14 },
  title: { color: "#fff", fontSize: 26, fontWeight: "900", paddingHorizontal: 16 },
  sub: { color: "#a3a3a3", paddingHorizontal: 16, marginBottom: 8 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  card: { width: "47%", backgroundColor: "#141414", borderRadius: 16, padding: 16, borderWidth: 1, borderColor: "#2a2a2a" },
  icon: { fontSize: 28, marginBottom: 6 },
  ct: { color: "#fff", fontWeight: "800", fontSize: 16 },
  cs: { color: "#a3a3a3", fontSize: 12, marginTop: 2 },
  btn: { marginTop: 20, backgroundColor: "#262626", borderRadius: 12, padding: 14, alignItems: "center" },
  btnT: { color: "#fff", fontWeight: "700" },
});
