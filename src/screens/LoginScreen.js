import React, { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator,
} from "react-native";
import { colors } from "../theme/colors";
import { supabase } from "../lib/supabase";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function LoginScreen({ onDone, onRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const login = async () => {
    if (!email || !password) {
      Alert.alert("Erreur", "Remplis tous les champs");
      return;
    }
    setLoading(true);
    try {
      let mail = email.includes("@") ? email : email.replace(/\D/g, "") + "@boom.app";
      const { error } = await supabase.auth.signInWithPassword({ email: mail, password });
      if (error) {
        // fallback local
        const raw = await AsyncStorage.getItem("boom-users");
        const users = raw ? JSON.parse(raw) : [];
        const u = users.find((x) => (x.email === mail || x.username === email) && x.password === password);
        if (!u) throw error;
      }
      await AsyncStorage.setItem("boom-logged", "true");
      onDone?.();
    } catch (e) {
      Alert.alert("Connexion", e.message || "Identifiants incorrects");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.box}>
      <Text style={styles.logo}>BOOM</Text>
      <Text style={styles.sub}>Connecte-toi pour continuer</Text>
      <TextInput style={styles.input} placeholder="E-mail ou téléphone" placeholderTextColor={colors.muted} autoCapitalize="none" value={email} onChangeText={setEmail} />
      <TextInput style={styles.input} placeholder="Mot de passe" placeholderTextColor={colors.muted} secureTextEntry value={password} onChangeText={setPassword} />
      <TouchableOpacity style={styles.btn} onPress={login} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnT}>Se connecter</Text>}
      </TouchableOpacity>
      <TouchableOpacity onPress={onRegister}>
        <Text style={styles.link}>Pas de compte ? <Text style={{ color: colors.primary, fontWeight: "700" }}>Inscris-toi</Text></Text>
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
