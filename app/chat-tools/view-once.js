import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
export default function ViewOnce() {
  const [seen, setSeen] = useState(false);
  return (
    <View style={styles.root}>
      <Text style={styles.logo}>⚡BOOM · Vu 1 fois</Text>
      {!seen ? (
        <TouchableOpacity style={styles.box} onPress={() => setSeen(true)}>
          <Text style={styles.hint}>Appuie pour voir · disparait apres 1 vue</Text>
        </TouchableOpacity>
      ) : (
        <Image source={{ uri: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800" }} style={styles.img} onLoad={() => setTimeout(() => router.back(), 2500)} />
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", justifyContent: "center", alignItems: "center" },
  logo: { position: "absolute", top: 52, color: "#ff6a00", fontWeight: "900" },
  box: { padding: 40, borderWidth: 1, borderColor: "#ff6a00", borderRadius: 16 },
  hint: { color: "#fff", textAlign: "center" },
  img: { width: "100%", height: "70%" },
});
