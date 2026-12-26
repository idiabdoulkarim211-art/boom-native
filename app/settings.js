import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";

const ITEMS = [
  { t: "Notifications", s: "Likes, commentaires, goals", go: "/notifications" },
  { t: "Langue", s: "Hausa, Francais, English...", go: "/system/language" },
  { t: "Hors ligne / faible connexion", s: "Telechargements", go: "/system/offline" },
  { t: "Theme", s: "Noir & orange Boom", go: null },
  { t: "Compte prive", s: "Qui peut te suivre", go: null },
  { t: "Bloquer / Signaler", s: "Securite", go: null },
  { t: "Recherche", s: "Personnes, videos, sons", go: "/search" },
  { t: "Tendances", s: "Videos & hashtags", go: "/search/trending" },
  { t: "AI Boom", s: "Vocal, traduction, legende", go: "/(tabs)/ai" },
  { t: "Vider le cache", s: "App plus rapide", go: "cache" },
  { t: "Aide & Support", s: "Envoyer un probleme", go: "/legal/help" },
  { t: "Conditions d'utilisation", s: "Play Store / App Store", go: "/legal/terms" },
  { t: "Confidentialite", s: "Politique", go: "/legal/privacy" },
  { t: "Admin", s: "Proprietaire", go: "/admin" },
  { t: "Supprimer mon compte", s: "Action definitive", go: "delete" },
];

export default function Settings() {
  const onPress = async (it) => {
    if (it.go === "cache") return Alert.alert("BOOM", "Cache nettoye.");
    if (it.go === "delete") {
      return Alert.alert("Supprimer le compte ?", "Action definitive", [
        { text: "Annuler", style: "cancel" },
        { text: "Supprimer", style: "destructive", onPress: async () => {
          try { await AsyncStorage.multiRemove(["boom-logged", "boom-user"]); } catch (_) {}
          router.replace("/");
        }},
      ]);
    }
    if (it.go) router.push(it.go);
  };
  const logout = async () => {
    try { await AsyncStorage.multiRemove(["boom-logged", "boom-user"]); router.replace("/"); } catch (_) {}
  };
  return (
    <View style={styles.root}>
      <View style={styles.head}>
        <TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <Text style={styles.title}>Parametres</Text>
        <Text style={{ color: "#ff6a00", fontWeight: "900" }}>⚡</Text>
      </View>
      <ScrollView>
        {ITEMS.map((it) => (
          <TouchableOpacity key={it.t} style={styles.row} onPress={() => onPress(it)}>
            <View>
              <Text style={[styles.rt, it.go === "delete" && { color: "#ff3b30" }]}>{it.t}</Text>
              <Text style={styles.rs}>{it.s}</Text>
            </View>
            <Text style={{ color: "#666" }}>›</Text>
          </TouchableOpacity>
        ))}
        <TouchableOpacity style={styles.logout} onPress={logout}><Text style={{ color: "#fff", fontWeight: "800" }}>Se deconnecter</Text></TouchableOpacity>
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 48 },
  head: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 14, marginBottom: 8 },
  back: { color: "#fff", fontSize: 28 },
  title: { color: "#fff", fontWeight: "800", fontSize: 17 },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 16, borderBottomWidth: 1, borderBottomColor: "#1a1a1a" },
  rt: { color: "#fff", fontWeight: "600", fontSize: 15 },
  rs: { color: "#a3a3a3", fontSize: 12, marginTop: 2 },
  logout: { margin: 16, backgroundColor: "#ff6a00", borderRadius: 12, padding: 14, alignItems: "center" },
});
