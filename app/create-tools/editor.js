import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { router } from "expo-router";
const TOOLS = ["Musique", "Stickers", "Texte", "Filtres", "Vitesse", "Collage", "Effets", "Voix"];
export default function Editor() {
  const [sel, setSel] = useState("Filtres");
  return (
    <View style={styles.root}>
      <View style={styles.top}>
        <TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <Text style={styles.title}>Editeur video</Text>
        <Text style={styles.logo}>⚡</Text>
      </View>
      <Image source={{ uri: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800" }} style={styles.preview} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tools}>
        {TOOLS.map((t) => (
          <TouchableOpacity key={t} style={[styles.tool, sel === t && styles.toolOn]} onPress={() => setSel(t)}>
            <Text style={{ color: "#fff", fontWeight: "700", fontSize: 13 }}>{t}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <Text style={styles.hint}>Outil : {sel}</Text>
      <TouchableOpacity style={styles.btn} onPress={() => router.back()}><Text style={styles.btnT}>Suivant</Text></TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 48 },
  top: { flexDirection: "row", alignItems: "center", paddingHorizontal: 14 },
  back: { color: "#fff", fontSize: 26, width: 36 },
  title: { color: "#fff", fontWeight: "800", flex: 1 },
  logo: { color: "#ff6a00", fontSize: 20 },
  preview: { width: "100%", height: 360, marginTop: 8, backgroundColor: "#111" },
  tools: { paddingHorizontal: 12, marginTop: 14, maxHeight: 48 },
  tool: { backgroundColor: "#141414", borderRadius: 20, paddingHorizontal: 14, paddingVertical: 10, marginRight: 8, borderWidth: 1, borderColor: "#2a2a2a" },
  toolOn: { borderColor: "#ff6a00", backgroundColor: "#1a1208" },
  hint: { color: "#a3a3a3", textAlign: "center", marginTop: 12 },
  btn: { margin: 16, backgroundColor: "#ff6a00", borderRadius: 12, padding: 14, alignItems: "center" },
  btnT: { color: "#fff", fontWeight: "800" },
});
