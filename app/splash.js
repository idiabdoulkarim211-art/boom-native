import React, { useEffect } from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";

export default function Splash() {
  useEffect(() => {
    const t = setTimeout(async () => {
      try {
        const logged = await AsyncStorage.getItem("boom-logged");
        if (logged === "true") {
          router.replace("/(tabs)");
          return;
        }
      } catch (_) {}
      try {
        router.replace("/");
      } catch (_) {}
    }, 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <View style={styles.root}>
      <Text style={styles.bolt}>⚡</Text>
      <Text style={styles.brand}>BOOM</Text>
      <ActivityIndicator color="#ff6a00" style={{ marginTop: 24 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", alignItems: "center", justifyContent: "center" },
  bolt: { fontSize: 64 },
  brand: { color: "#ff6a00", fontSize: 42, fontWeight: "900", letterSpacing: 4, marginTop: 8 },
});
