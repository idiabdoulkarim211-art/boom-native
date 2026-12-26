import React, { useEffect, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Image, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
export default function EditProfile() {
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [bio, setBio] = useState("");
  const [link, setLink] = useState("");
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem("boom-user");
        if (raw) {
          const u = JSON.parse(raw);
          setFullName(u.fullName || "");
          setUsername(u.username || "");
          setBio(u.bio || "");
          setLink(u.link || "");
        }
      } catch (_) {}
    })();
  }, []);
  const save = async () => {
    try {
      const raw = await AsyncStorage.getItem("boom-user");
      const u = raw ? JSON.parse(raw) : {};
      const next = { ...u, fullName, username, bio, link };
      await AsyncStorage.setItem("boom-user", JSON.stringify(next));
      Alert.alert("BOOM", "Profil mis a jour");
      router.back();
    } catch (_) {
      Alert.alert("BOOM", "Erreur de sauvegarde");
    }
  };
  return (
    <View style={styles.root}>
      <View style={styles.top}>
        <TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <Text style={styles.title}>Modifier le profil</Text>
        <Text style={styles.logo}>⚡</Text>
      </View>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Image source={{ uri: "https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=800" }} style={styles.cover} />
        <Text style={styles.change}>Changer la couverture</Text>
        <Image source={{ uri: "https://i.pravatar.cc/150?img=12" }} style={styles.av} />
        <Text style={styles.change}>Changer la photo</Text>
        <Text style={styles.label}>Nom</Text>
        <TextInput style={styles.input} value={fullName} onChangeText={setFullName} placeholderTextColor="#666" placeholder="Nom complet" />
        <Text style={styles.label}>Nom d'utilisateur</Text>
        <TextInput style={styles.input} value={username} onChangeText={setUsername} autoCapitalize="none" placeholderTextColor="#666" placeholder="@username" />
        <Text style={styles.label}>Bio</Text>
        <TextInput style={[styles.input, { height: 80 }]} value={bio} onChangeText={setBio} multiline placeholderTextColor="#666" placeholder="Ta bio Boom" />
        <Text style={styles.label}>Lien</Text>
        <TextInput style={styles.input} value={link} onChangeText={setLink} autoCapitalize="none" placeholderTextColor="#666" placeholder="https://" />
        <TouchableOpacity style={styles.btn} onPress={save}><Text style={styles.btnT}>Enregistrer</Text></TouchableOpacity>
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
  cover: { width: "100%", height: 120, borderRadius: 12, backgroundColor: "#111" },
  av: { width: 80, height: 80, borderRadius: 40, alignSelf: "center", marginTop: -40, borderWidth: 3, borderColor: "#0a0a0a" },
  change: { color: "#ff6a00", textAlign: "center", marginVertical: 8, fontWeight: "700" },
  label: { color: "#a3a3a3", marginTop: 10, marginBottom: 6 },
  input: { backgroundColor: "#141414", borderRadius: 10, padding: 12, color: "#fff", borderWidth: 1, borderColor: "#2a2a2a" },
  btn: { marginTop: 20, backgroundColor: "#ff6a00", borderRadius: 12, padding: 14, alignItems: "center" },
  btnT: { color: "#fff", fontWeight: "800" },
});
