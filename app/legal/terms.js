import React from "react";
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function Terms() {
  return (
    <View style={styles.root}>
      <TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←  Conditions d'utilisation</Text></TouchableOpacity>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={styles.logo}>⚡ BOOM</Text>
        <Text style={styles.p}>En utilisant BOOM, tu acceptes nos regles : respect des autres, pas de contenus illegaux, pas de harcelement. Les comptes peuvent etre suspendus en cas d'abus.</Text>
        <Text style={styles.p}>Les createurs restent proprietaires de leurs contenus. BOOM peut afficher des publicites (AdMob).</Text>
        <Text style={styles.p}>Version 3.0 — pour Play Store et App Store.</Text>
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 52 },
  back: { color: "#fff", fontSize: 16, fontWeight: "700", paddingHorizontal: 16 },
  logo: { color: "#ff6a00", fontWeight: "900", fontSize: 20, marginBottom: 12 },
  p: { color: "#ccc", lineHeight: 22, marginBottom: 14 },
});
