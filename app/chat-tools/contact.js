import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
export default function ContactShare() {
  return (
    <View style={styles.root}>
      <Text style={styles.logo}>⚡BOOM</Text>
      <Text style={styles.title}>Envoyer un contact</Text>
      {["Maya K.", "Hugo B.", "Lina S."].map((n) => (
        <TouchableOpacity key={n} style={styles.row} onPress={() => router.back()}>
          <Text style={styles.name}>{n}</Text>
          <Text style={{ color: "#ff6a00" }}>Envoyer</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 52, paddingHorizontal: 16 },
  logo: { color: "#ff6a00", fontWeight: "900" },
  title: { color: "#fff", fontWeight: "800", fontSize: 20, marginVertical: 12 },
  row: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: "#1a1a1a" },
  name: { color: "#fff", fontWeight: "600" },
});
