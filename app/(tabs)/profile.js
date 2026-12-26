import React, { useEffect, useState } from "react";
import {
  View, Text, Image, ScrollView, TouchableOpacity, StyleSheet, Dimensions, Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { signOut } from "../../src/services/auth";
import { router } from "expo-router";
import { showRewarded } from "../../src/services/admob";
import AdBanner from "../../src/components/AdBanner";

const { width } = Dimensions.get("window");
const GRID = [
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
  "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400",
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400",
];

export default function Profile() {
  const [user, setUser] = useState({ fullName: "Toi", username: "boom.user", followers: 0, following: 0, posts: 0 });

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem("boom-user");
        if (raw) {
          const u = JSON.parse(raw);
          setUser((p) => ({
            ...p,
            fullName: u.fullName || p.fullName,
            username: u.username || p.username,
          }));
        }
      } catch (_) {}
    })();
  }, []);

  const logout = async () => {
    try { await signOut(); } catch (_) {
      try { await AsyncStorage.multiRemove(["boom-logged", "boom-user"]); } catch (_) {}
    }
    try { router.replace("/"); } catch (_) {}
  };

  return (
    <ScrollView style={styles.root}>
      {/* Cover */}
      <Image
        source={{ uri: "https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=1200" }}
        style={styles.cover}
      />
      <View style={styles.avatarWrap}>
        <Image source={{ uri: "https://i.pravatar.cc/150?img=12" }} style={styles.avatar} />
        <TouchableOpacity style={styles.plus}><Text style={{ color: "#fff", fontWeight: "800" }}>+</Text></TouchableOpacity>
      </View>

      <View style={styles.info}>
        <Text style={styles.name}>{user.fullName} <Text style={{ color: "#ff6a00" }}>✓</Text></Text>
        <Text style={styles.user}>@{user.username}</Text>
        <Text style={styles.bio}>Createur Boom · Energie pure ⚡</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 12, marginBottom: 4 }}>
          {["Voyage", "Sport", "Musique", "Coulisses"].map((h, i) => (
            <TouchableOpacity key={h} style={{ alignItems: "center", marginRight: 14 }} onPress={() => router.push("/stories")}>
              <View style={{ padding: 2, borderRadius: 32, borderWidth: 2, borderColor: "#ff6a00" }}>
                <Image source={{ uri: "https://i.pravatar.cc/150?img=" + String(10 + i) }} style={{ width: 56, height: 56, borderRadius: 28 }} />
              </View>
              <Text style={{ color: "#fff", fontSize: 11, marginTop: 4 }}>{h}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        <View style={styles.stats}>
          <View style={styles.stat}><Text style={styles.sn}>{user.posts}</Text><Text style={styles.sl}>Booms</Text></View>
          <View style={styles.stat}><Text style={styles.sn}>{user.followers}</Text><Text style={styles.sl}>Abonnes</Text></View>
          <View style={styles.stat}><Text style={styles.sn}>{user.following}</Text><Text style={styles.sl}>Abonnements</Text></View>
        </View>
        <View style={styles.actions}>
          <TouchableOpacity style={styles.btnPrimary} onPress={() => router.push("/profile-edit/edit")}><Text style={styles.btnT}>Modifier le profil</Text></TouchableOpacity>
          <TouchableOpacity style={styles.btnGhost} onPress={() => router.push("/profile-edit/qr")}><Text style={styles.btnGT}>QR</Text></TouchableOpacity>
          <TouchableOpacity style={styles.btnGhost} onPress={() => router.push("/settings")}><Text style={styles.btnGT}>⚙️</Text></TouchableOpacity>
        </View>
      </View>

      
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, paddingHorizontal: 16, marginBottom: 12 }}>
        {[
          ["Enregistres", "/social/saved"],
          ["Abonnes", "/social/followers"],
          ["Amis proches", "/social/close-friends"],
          ["Gains", "/creator/wallet"],
          ["Verifie", "/profile-edit/verify"],
          ["Highlights", "/social/highlights"],
        ].map(([label, go]) => (
          <TouchableOpacity key={label} onPress={() => router.push(go)} style={{ backgroundColor: "#141414", borderRadius: 20, paddingHorizontal: 12, paddingVertical: 8, borderWidth: 1, borderColor: "#2a2a2a" }}>
            <Text style={{ color: "#fff", fontSize: 12, fontWeight: "600" }}>{label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.grid}>
        {GRID.map((uri, i) => (
          <Image key={i} source={{ uri }} style={styles.cell} />
        ))}
      </View>

      <TouchableOpacity style={styles.reward} onPress={async () => { try { await showRewarded(); } catch (_) {} }}>
        <Text style={styles.btnT}>Regarder une pub (bonus)</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.logout} onPress={logout}>
        <Text style={styles.btnT}>Se deconnecter</Text>
      </TouchableOpacity>
      <AdBanner />
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const cell = (width - 4) / 3;
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a" },
  cover: { width, height: 140, backgroundColor: "#1a1a1a" },
  avatarWrap: { marginTop: -40, alignItems: "center" },
  avatar: { width: 88, height: 88, borderRadius: 44, borderWidth: 3, borderColor: "#0a0a0a" },
  plus: { position: "absolute", right: width / 2 - 52, bottom: 0, backgroundColor: "#ff6a00", width: 24, height: 24, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  info: { alignItems: "center", paddingHorizontal: 16, marginTop: 8 },
  name: { color: "#fff", fontSize: 20, fontWeight: "800" },
  user: { color: "#a3a3a3", marginTop: 2 },
  bio: { color: "#fff", marginTop: 8, textAlign: "center" },
  stats: { flexDirection: "row", marginTop: 16, gap: 28 },
  stat: { alignItems: "center" },
  sn: { color: "#fff", fontWeight: "900", fontSize: 18 },
  sl: { color: "#a3a3a3", fontSize: 12, marginTop: 2 },
  actions: { flexDirection: "row", gap: 8, marginTop: 14, marginBottom: 16 },
  btnPrimary: { backgroundColor: "#ff6a00", paddingHorizontal: 20, paddingVertical: 10, borderRadius: 10 },
  btnGhost: { backgroundColor: "#141414", paddingHorizontal: 14, paddingVertical: 10, borderRadius: 10, borderWidth: 1, borderColor: "#2a2a2a" },
  btnT: { color: "#fff", fontWeight: "700" },
  btnGT: { fontSize: 16 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 2 },
  cell: { width: cell, height: cell, backgroundColor: "#111" },
  reward: { margin: 16, backgroundColor: "#262626", borderRadius: 12, padding: 14, alignItems: "center" },
  logout: { marginHorizontal: 16, backgroundColor: "#ff6a00", borderRadius: 12, padding: 14, alignItems: "center", marginBottom: 8 },
});
