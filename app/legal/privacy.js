import React from "react";
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function Privacy() {
  return (
    <View style={styles.root}>
      <TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←  Confidentialite</Text></TouchableOpacity>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={styles.logo}>⚡ BOOM</Text>
        <Text style={styles.p}>Nous collectons le minimum : compte, contenus publies, donnees techniques pour stabilite et pubs.</Text>
        <Text style={styles.p}>Tu peux supprimer ton compte dans Parametres. Les messages prives ne sont pas vendus.</Text>
        <Text style={styles.p}>Contact support : support@boom.app</Text>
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
