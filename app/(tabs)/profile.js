import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { showRewarded } from "../../src/services/admob";
import AdBanner from "../../src/components/AdBanner";

export default function Profile() {
  const [user, setUser] = useState({ username: "boom", fullName: "Boom" });

  useEffect(() => {
    AsyncStorage.getItem("boom-user").then((raw) => {
      if (raw) {
        try {
          setUser(JSON.parse(raw));
        } catch (_) {}
      }
    });
  }, []);

  const logout = async () => {
    try {
      await AsyncStorage.removeItem("boom-logged");
    } catch (_) {}
    router.replace("/");
  };

  return (
    <View style={styles.root}>
      <Text style={styles.username}>{user.username || "boom"}</Text>
      <Image
        source={{ uri: "https://i.pravatar.cc/150?img=12" }}
        style={styles.avatar}
      />
      <Text style={styles.name}>{user.fullName || "Boom"}</Text>
      <View style={styles.stats}>
        <View style={styles.stat}>
          <Text style={styles.n}>0</Text>
          <Text style={styles.l}>publications</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.n}>0</Text>
          <Text style={styles.l}>followers</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.n}>0</Text>
          <Text style={styles.l}>suivi(e)s</Text>
        </View>
      </View>
      <TouchableOpacity
        style={[styles.btn, { backgroundColor: "#262626", marginBottom: 10 }]}
        onPress={async () => {
          try { await showRewarded(); } catch (_) {}
        }}
      >
        <Text style={styles.btnT}>Regarder une pub (bonus)</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.btn} onPress={logout}>
        <Text style={styles.btnT}>Se deconnecter</Text>
      </TouchableOpacity>
      <AdBanner />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 56, alignItems: "center", paddingHorizontal: 20 },
  username: { color: "#fff", fontSize: 20, fontWeight: "800", alignSelf: "flex-start" },
  avatar: { width: 90, height: 90, borderRadius: 45, marginTop: 24, borderWidth: 2, borderColor: "#ff6a00" },
  name: { color: "#fff", fontWeight: "700", marginTop: 12, fontSize: 16 },
  stats: { flexDirection: "row", marginTop: 24, gap: 28 },
  stat: { alignItems: "center" },
  n: { color: "#fff", fontWeight: "800", fontSize: 18 },
  l: { color: "#a3a3a3", fontSize: 12, marginTop: 2 },
  btn: { marginTop: 36, backgroundColor: "#ff6a00", paddingHorizontal: 28, paddingVertical: 12, borderRadius: 10 },
  btnT: { color: "#fff", fontWeight: "700" },
});
