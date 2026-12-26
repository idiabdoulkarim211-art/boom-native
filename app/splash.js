import React, { useEffect } from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";

export default function Splash() {
  useEffect(() => {
    let t = setTimeout(async () => {
      try {
        const logged = await AsyncStorage.getItem("boom-logged");
        if (logged === "true") router.replace("/(tabs)");
        else router.replace("/");
      } catch (_) {
        router.replace("/");
      }
    }, 1800);
    return () => clearTimeout(t);
  }, []);

  return (
    <View style={styles.root}>
      <Text style={styles.logo}>⚡</Text>
      <Text style={styles.brand}>BOOM</Text>
      <ActivityIndicator color="#ff6a00" style={{ marginTop: 28 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", alignItems: "center", justifyContent: "center" },
  logo: { fontSize: 64 },
  brand: { color: "#ff6a00", fontSize: 42, fontWeight: "900", letterSpacing: 4, marginTop: 8 },
});
