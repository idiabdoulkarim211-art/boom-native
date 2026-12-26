import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert, Share } from "react-native";
import { router } from "expo-router";
const APPS = [
  { id: "wa", label: "WhatsApp", icon: "📱" },
  { id: "fb", label: "Facebook", icon: "📘" },
  { id: "x", label: "X", icon: "𝕏" },
  { id: "sms", label: "SMS", icon: "💬" },
  { id: "copy", label: "Copier le lien", icon: "🔗" },
];
export default function ShareSheet() {
  const onShare = async (id) => {
    try {
      if (id === "copy") {
        Alert.alert("BOOM", "Lien copie : https://boom.app/v/demo");
        return;
      }
      await Share.share({ message: "Regarde ca sur BOOM ⚡ https://boom.app/v/demo" });
    } catch (_) {}
  };
  return (
    <View style={styles.root}>
      <View style={styles.sheet}>
        <Text style={styles.logo}>⚡ BOOM</Text>
        <Text style={styles.title}>Partager</Text>
        <View style={styles.grid}>
          {APPS.map((a) => (
            <TouchableOpacity key={a.id} style={styles.item} onPress={() => onShare(a.id)}>
              <Text style={{ fontSize: 28 }}>{a.icon}</Text>
              <Text style={styles.label}>{a.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <TouchableOpacity style={styles.cancel} onPress={() => router.back()}>
          <Text style={{ color: "#fff", fontWeight: "700" }}>Annuler</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "rgba(0,0,0,0.6)", justifyContent: "flex-end" },
  sheet: { backgroundColor: "#141414", borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20 },
  logo: { color: "#ff6a00", fontWeight: "900", textAlign: "center" },
  title: { color: "#fff", fontWeight: "800", fontSize: 18, textAlign: "center", marginVertical: 10 },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-around", marginVertical: 12 },
  item: { alignItems: "center", width: "30%", marginVertical: 12 },
  label: { color: "#ccc", fontSize: 12, marginTop: 6 },
  cancel: { backgroundColor: "#262626", borderRadius: 12, padding: 14, alignItems: "center", marginTop: 8 },
});
