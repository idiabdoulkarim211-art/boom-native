import React, { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator,
} from "react-native";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { colors } from "../src/theme/colors";
import { supabase } from "../src/lib/supabase";

export default function Register() {
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!email || !fullName || !username || !password) {
      Alert.alert("Erreur", "Remplis tous les champs");
      return;
    }
    if (password.length < 6) {
      Alert.alert("Erreur", "Mot de passe min. 6 caractères");
      return;
    }
    setLoading(true);
    const mail = email.includes("@") ? email : email.replace(/\D/g, "") + "@boom.app";
    try {
      await supabase.auth.signUp({
        email: mail,
        password,
        options: { data: { username, full_name: fullName } },
      });
    } catch (_) {}
    // Always save local fallback
    const raw = await AsyncStorage.getItem("boom-users");
    const users = raw ? JSON.parse(raw) : [];
    users.push({ email: mail, password, username, fullName });
    await AsyncStorage.setItem("boom-users", JSON.stringify(users));
    await AsyncStorage.setItem("boom-logged", "true");
    setLoading(false);
    router.replace("/(tabs)");
  };

  return (
    <View style={styles.box}>
      <Text style={styles.logo}>BOOM</Text>
      <Text style={styles.sub}>Crée un compte</Text>
      <TextInput style={styles.input} placeholder="E-mail ou téléphone" placeholderTextColor={colors.muted} autoCapitalize="none" value={email} onChangeText={setEmail} />
      <TextInput style={styles.input} placeholder="Nom complet" placeholderTextColor={colors.muted} value={fullName} onChangeText={setFullName} />
      <TextInput style={styles.input} placeholder="Nom d'utilisateur" placeholderTextColor={colors.muted} autoCapitalize="none" value={username} onChangeText={setUsername} />
      <TextInput style={styles.input} placeholder="Mot de passe" placeholderTextColor={colors.muted} secureTextEntry value={password} onChangeText={setPassword} />
      <TouchableOpacity style={styles.btn} onPress={submit} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnT}>S'inscrire</Text>}
      </TouchableOpacity>
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.link}>Tu as un compte ? <Text style={{ color: colors.primary, fontWeight: "700" }}>Connecte-toi</Text></Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flex: 1, backgroundColor: colors.bg, justifyContent: "center", padding: 28 },
  logo: { fontSize: 42, fontWeight: "900", color: colors.primary, textAlign: "center", marginBottom: 8 },
  sub: { color: colors.muted, textAlign: "center", marginBottom: 28 },
  input: { backgroundColor: "#141414", borderWidth: 1, borderColor: colors.border, borderRadius: 10, padding: 14, color: colors.text, marginBottom: 12 },
  btn: { backgroundColor: colors.primary, borderRadius: 10, padding: 14, alignItems: "center", marginTop: 6 },
  btnT: { color: "#fff", fontWeight: "700", fontSize: 16 },
  link: { color: colors.muted, textAlign: "center", marginTop: 20 },
});

export function ErrorBoundary({ error }) {
  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#000" }}>
      <Text style={{ color: "red", fontSize: 16 }}>{error.message}</Text>
    </View>
  );
}
