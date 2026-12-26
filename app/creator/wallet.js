import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from "react-native";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { showRewarded, showInterstitial } from "../../src/services/admob";

export default function Wallet() {
  const [earnings, setEarnings] = useState(0);
  const [views, setViews] = useState(0);

  useEffect(() => {
    (async () => {
      try {
        const e = await AsyncStorage.getItem("boom-earnings");
        const v = await AsyncStorage.getItem("boom-views");
        if (e) setEarnings(Number(e) || 0);
        if (v) setViews(Number(v) || 0);
      } catch (_) {}
    })();
  }, []);

  const addReward = async () => {
    const ok = await showRewarded();
    if (ok) {
      const next = earnings + 50;
      setEarnings(next);
      try { await AsyncStorage.setItem("boom-earnings", String(next)); } catch (_) {}
      Alert.alert("BOOM", "+50 FCFA (test rewarded)");
    } else {
      Alert.alert("BOOM", "Pub non dispo encore (delai AdMob ou APK sans SDK)");
    }
  };

  const showInter = async () => {
    const ok = await showInterstitial();
    if (!ok) Alert.alert("BOOM", "Interstitial non charge");
  };

  return (
    <View style={styles.root}>
      <View style={styles.top}>
        <TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <Text style={styles.title}>Argent createur</Text>
        <Text style={styles.logo}>⚡</Text>
      </View>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <View style={styles.card}>
          <Text style={styles.label}>Cagnotte (test local + AdMob)</Text>
          <Text style={styles.money}>{earnings.toLocaleString()} FCFA</Text>
          <Text style={styles.meta}>Rewarded AdMob + vues eligibles</Text>
        </View>
        <View style={styles.row}>
          <View style={styles.mini}><Text style={styles.n}>{views.toLocaleString()}</Text><Text style={styles.l}>Vues</Text></View>
          <View style={styles.mini}><Text style={styles.n}>AdMob</Text><Text style={styles.l}>Actif</Text></View>
        </View>
        <TouchableOpacity style={styles.btn} onPress={addReward}>
          <Text style={styles.btnT}>Regarder rewarded (+ gains)</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.btn, { backgroundColor: "#262626" }]} onPress={showInter}>
          <Text style={styles.btnT}>Tester interstitial</Text>
        </TouchableOpacity>
        <Text style={styles.note}>
          Cree un bloc Interstitial dans AdMob et remplace ADMOB.interstitial si besoin.
          Les vrais paiements passent par ton compte AdMob Google.
        </Text>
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
  card: { backgroundColor: "#141414", borderRadius: 16, padding: 20, borderWidth: 1, borderColor: "#ff6a00" },
  label: { color: "#a3a3a3" },
  money: { color: "#ff6a00", fontSize: 32, fontWeight: "900", marginVertical: 8 },
  meta: { color: "#666", fontSize: 12 },
  row: { flexDirection: "row", gap: 10, marginTop: 14 },
  mini: { flex: 1, backgroundColor: "#141414", borderRadius: 12, padding: 14 },
  n: { color: "#fff", fontWeight: "900", fontSize: 18 },
  l: { color: "#a3a3a3", marginTop: 4 },
  btn: { marginTop: 12, backgroundColor: "#ff6a00", borderRadius: 12, padding: 14, alignItems: "center" },
  btnT: { color: "#fff", fontWeight: "800" },
  note: { color: "#666", marginTop: 14, fontSize: 12, lineHeight: 18 },
});
