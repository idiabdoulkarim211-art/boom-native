import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { router } from "expo-router";
export default function Trending() {
  return (
    <View style={styles.root}>
      <View style={styles.top}>
        <TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <Text style={styles.title}>Tendances</Text>
        <Text style={styles.logo}>⚡</Text>
      </View>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={styles.h}>Videos</Text>
        <Text style={styles.i}>1. Concert Boom Session · 1,2 M vues</Text>
        <Text style={styles.i}>2. Skate night · 890 k</Text>
        <Text style={styles.h}>Sons</Text>
        <Text style={styles.i}>🎵 Midnight Drive · 128 k videos</Text>
        <Text style={styles.h}>Hashtags</Text>
        <Text style={styles.i}>#boomnation · #afro · #can2025</Text>
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 48 },
  top: { flexDirection: "row", alignItems: "center", paddingHorizontal: 14 },
  back: { color: "#fff", fontSize: 26, width: 36 },
  title: { color: "#fff", fontWeight: "800", flex: 1 },
  logo: { color: "#ff6a00", fontSize: 20 },
  h: { color: "#ff6a00", fontWeight: "800", marginTop: 16, marginBottom: 8 },
  i: { color: "#fff", marginBottom: 8 },
});
