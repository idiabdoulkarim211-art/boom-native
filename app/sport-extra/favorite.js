import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Switch } from "react-native";
import { router } from "expo-router";
export default function FavoriteTeam() {
  const [alert, setAlert] = useState(true);
  return (
    <View style={styles.root}>
      <View style={styles.top}><TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <Text style={styles.title}>Equipe favorite</Text><Text style={styles.logo}>⚡</Text></View>
      <Text style={styles.team}>🇳🇪 Niger</Text>
      <View style={styles.row}>
        <Text style={{ color: "#fff" }}>Alerte but</Text>
        <Switch value={alert} onValueChange={setAlert} trackColor={{ true: "#ff6a00" }} />
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 48, paddingHorizontal: 14 },
  top: { flexDirection: "row", alignItems: "center" },
  back: { color: "#fff", fontSize: 26, width: 36 },
  title: { color: "#fff", fontWeight: "800", flex: 1 },
  logo: { color: "#ff6a00", fontSize: 20 },
  team: { color: "#fff", fontSize: 28, fontWeight: "900", marginVertical: 24, textAlign: "center" },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", backgroundColor: "#141414", padding: 16, borderRadius: 12 },
});
