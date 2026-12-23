import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  SafeAreaView,
} from "react-native";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { colors } from "../src/theme/colors";

export default function Register() {
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!email.trim() || !fullName.trim() || !username.trim() || !password) {
      Alert.alert("Erreur", "Remplis tous les champs");
      return;
    }
    if (password.length < 6) {
      Alert.alert("Erreur", "Mot de passe min. 6 caractères");
      return;
    }
    setLoading(true);
    try {
      const mail = email.includes("@")
        ? email.trim().toLowerCase()
        : email.replace(/\D/g, "") + "@boom.app";

      let users = [];
      try {
        const raw = await AsyncStorage.getItem("boom-users");
        users = raw ? JSON.parse(raw) : [];
      } catch (_) {
        users = [];
      }

      if (users.some((u) => u.email === mail || u.username === username.trim())) {
        Alert.alert("Compte", "Ce compte existe déjà. Connecte-toi.");
        setLoading(false);
        return;
      }

      users.push({
        email: mail,
        password,
        username: username.trim(),
        fullName: fullName.trim(),
      });

      await AsyncStorage.setItem("boom-users", JSON.stringify(users));
      await AsyncStorage.setItem("boom-logged", "true");
      await AsyncStorage.setItem(
        "boom-user",
        JSON.stringify({
          email: mail,
          username: username.trim(),
          fullName: fullName.trim(),
        })
      );

      router.replace("/(tabs)");
    } catch (e) {
      Alert.alert("Erreur", e?.message || "Inscription impossible");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.box}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.logo}>BOOM</Text>
          <Text style={styles.sub}>Crée un compte</Text>

          <TextInput
            style={styles.input}
            placeholder="E-mail ou téléphone"
            placeholderTextColor={colors.muted}
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
          <TextInput
            style={styles.input}
            placeholder="Nom complet"
            placeholderTextColor={colors.muted}
            value={fullName}
            onChangeText={setFullName}
          />
          <TextInput
            style={styles.input}
            placeholder="Nom d'utilisateur"
            placeholderTextColor={colors.muted}
            autoCapitalize="none"
            value={username}
            onChangeText={setUsername}
          />
          <TextInput
            style={styles.input}
            placeholder="Mot de passe"
            placeholderTextColor={colors.muted}
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity style={styles.btn} onPress={submit} disabled={loading}>
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.btnT}>S'inscrire</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.back()} style={{ marginTop: 20 }}>
            <Text style={styles.link}>
              Tu as un compte ?{" "}
              <Text style={{ color: colors.primary, fontWeight: "700" }}>
                Connecte-toi
              </Text>
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#0a0a0a" },
  box: { flex: 1, backgroundColor: "#0a0a0a" },
  scroll: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 28,
    backgroundColor: "#0a0a0a",
  },
  logo: {
    fontSize: 42,
    fontWeight: "900",
    color: "#ff6a00",
    textAlign: "center",
    marginBottom: 8,
  },
  sub: { color: "#a3a3a3", textAlign: "center", marginBottom: 28 },
  input: {
    backgroundColor: "#141414",
    borderWidth: 1,
    borderColor: "#2a2a2a",
    borderRadius: 10,
    padding: 14,
    color: "#ffffff",
    marginBottom: 12,
  },
  btn: {
    backgroundColor: "#ff6a00",
    borderRadius: 10,
    padding: 14,
    alignItems: "center",
    marginTop: 6,
  },
  btnT: { color: "#fff", fontWeight: "700", fontSize: 16 },
  link: { color: "#a3a3a3", textAlign: "center" },
});