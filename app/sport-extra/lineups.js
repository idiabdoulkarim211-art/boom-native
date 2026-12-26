import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { router } from "expo-router";
export default function Lineups() {
  return (
    <View style={styles.root}>
      <View style={styles.top}><TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <Text style={styles.title}>Compositions</Text><Text style={styles.logo}>⚡</Text></View>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={styles.h}>🇳🇪 Niger (4-3-3)</Text>
        <Text style={styles.p}>GK Oumarou · DEF Issoufou, Souley, Moussa, Amadou · MIL Kané, Seydou, Mahamadou · ATT Morlaye, Boubacar, Ibrahim</Text>
        <Text style={styles.h}>🇲🇱 Mali (4-2-3-1)</Text>
        <Text style={styles.p}>GK Diarra · DEF Traore, Coulibaly, Sissoko, Diallo · MIL Bissouma, Camara · ATT Djenepo, Kone, Doumbia · ST Marega</Text>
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
  p: { color: "#fff", lineHeight: 22 },
});
