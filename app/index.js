import React, { useEffect, useState, useMemo } from "react";
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  ActivityIndicator, SafeAreaView, KeyboardAvoidingView,
  Platform, ScrollView, FlatList,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { COUNTRY_CODES } from "../src/data/countries";

export default function Index() {
  const [ready, setReady] = useState(false);
  const [mode, setMode] = useState("login");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [country, setCountry] = useState(COUNTRY_CODES[0] || { code: "+225", flag: "🇨🇮", name: "CI" });
  const [showCodes, setShowCodes] = useState(false);
  const [searchCode, setSearchCode] = useState("");

  const filteredCodes = useMemo(() => {
    const q = searchCode.trim().toLowerCase();
    if (!q) return COUNTRY_CODES;
    return COUNTRY_CODES.filter(
      (c) =>
        c.code.includes(q) ||
        c.name.toLowerCase().includes(q) ||
        c.flag.includes(q)
    );
  }, [searchCode]);

  useEffect(() => {
    (async () => {
      try {
        const v = await AsyncStorage.getItem("boom-logged");
        if (v === "true") {
          router.replace("/(tabs)");
          return;
        }
      } catch (_) {}
      setReady(true);
    })();
  }, []);

  const enter = async (user) => {
    try {
      await AsyncStorage.setItem("boom-logged", "true");
      if (user) await AsyncStorage.setItem("boom-user", JSON.stringify(user));
    } catch (_) {}
    try {
      router.replace("/(tabs)");
    } catch (_) {
      try { router.push("/(tabs)"); } catch (_) {}
    }
  };

  const fullPhone = () => country.code + phone.replace(/\D/g, "");

  const onLogin = async () => {
    setError("");
    if (!phone.trim() || !password) {
      setError("Remplis le numéro et le mot de passe");
      return;
    }
    setLoading(true);
    try {
      const mail = fullPhone().replace(/\+/g, "") + "@boom.app";
      let users = [];
      try {
        const raw = await AsyncStorage.getItem("boom-users");
        users = raw ? JSON.parse(raw) : [];
      } catch (_) { users = []; }
      const u = users.find(
        (x) =>
          (x.email === mail || x.phone === fullPhone() || x.username === phone.trim()) &&
          x.password === password
      );
      if (!u) {
        setError("Identifiants incorrects. Inscris-toi d'abord.");
        return;
      }
      await enter(u);
    } catch (_) {
      setError("Connexion impossible. Réessaie.");
    } finally {
      setLoading(false);
    }
  };

  const onRegister = async () => {
    setError("");
    if (!phone.trim() || !fullName.trim() || !username.trim() || !password) {
      setError("Remplis tous les champs");
      return;
    }
    if (password.length < 6) {
      setError("Mot de passe : minimum 6 caractères");
      return;
    }
    if (phone.replace(/\D/g, "").length < 8) {
      setError("Numéro de téléphone invalide");
      return;
    }
    setLoading(true);
    try {
      const mail = fullPhone().replace(/\+/g, "") + "@boom.app";
      let users = [];
      try {
        const raw = await AsyncStorage.getItem("boom-users");
        users = raw ? JSON.parse(raw) : [];
      } catch (_) { users = []; }
      if (users.some((u) => u.email === mail || u.phone === fullPhone() || u.username === username.trim())) {
        setError("Ce compte existe déjà. Connecte-toi.");
        return;
      }
      const u = {
        email: mail,
        phone: fullPhone(),
        password,
        username: username.trim(),
        fullName: fullName.trim(),
        countryCode: country.code,
      };
      users.push(u);
      await AsyncStorage.setItem("boom-users", JSON.stringify(users));
      await enter(u);
    } catch (_) {
      setError("Inscription impossible. Réessaie.");
    } finally {
      setLoading(false);
    }
  };

  if (!ready) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color="#ff6a00" size="large" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView contentContainerStyle={styles.box} keyboardShouldPersistTaps="handled">
          <Text style={styles.logo}>BOOM</Text>
          <Text style={styles.sub}>
            {mode === "login" ? "Connecte-toi pour continuer" : "Crée un compte"}
          </Text>

          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          <View style={styles.phoneRow}>
            <TouchableOpacity style={styles.codeBtn} onPress={() => setShowCodes(!showCodes)}>
              <Text style={styles.codeText}>{country.flag} {country.code} ▾</Text>
            </TouchableOpacity>
            <TextInput
              style={styles.phoneInput}
              placeholder="Numéro de téléphone"
              placeholderTextColor="#a3a3a3"
              keyboardType="phone-pad"
              value={phone}
              onChangeText={(t) => { setPhone(t); setError(""); }}
            />
          </View>

          {showCodes && (
            <View style={styles.codeList}>
              <TextInput
                style={styles.searchCode}
                placeholder="Rechercher pays ou code..."
                placeholderTextColor="#a3a3a3"
                value={searchCode}
                onChangeText={setSearchCode}
                autoCapitalize="none"
              />
              <ScrollView style={{ maxHeight: 200 }} nestedScrollEnabled keyboardShouldPersistTaps="handled">
                {filteredCodes.map((c) => (
                  <TouchableOpacity
                    key={c.code + c.name}
                    style={styles.codeItem}
                    onPress={() => {
                      setCountry(c);
                      setShowCodes(false);
                      setSearchCode("");
                    }}
                  >
                    <Text style={styles.codeItemText}>{c.flag}  {c.code}  {c.name}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          )}

          {mode === "register" && (
            <>
              <TextInput
                style={styles.input}
                placeholder="Nom complet"
                placeholderTextColor="#a3a3a3"
                value={fullName}
                onChangeText={(t) => { setFullName(t); setError(""); }}
              />
              <TextInput
                style={styles.input}
                placeholder="Nom d'utilisateur"
                placeholderTextColor="#a3a3a3"
                autoCapitalize="none"
                value={username}
                onChangeText={(t) => { setUsername(t); setError(""); }}
              />
            </>
          )}

          <TextInput
            style={styles.input}
            placeholder="Mot de passe"
            placeholderTextColor="#a3a3a3"
            secureTextEntry
            value={password}
            onChangeText={(t) => { setPassword(t); setError(""); }}
          />

          <TouchableOpacity
            style={styles.btn}
            onPress={mode === "login" ? onLogin : onRegister}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.btnT}>{mode === "login" ? "Se connecter" : "S'inscrire"}</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }}
            style={{ marginTop: 20 }}
          >
            <Text style={styles.link}>
              {mode === "login" ? (
                <>Pas de compte ? <Text style={styles.orange}>Inscris-toi</Text></>
              ) : (
                <>Tu as un compte ? <Text style={styles.orange}>Connecte-toi</Text></>
              )}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#0a0a0a" },
  center: { flex: 1, backgroundColor: "#0a0a0a", justifyContent: "center", alignItems: "center" },
  box: { flexGrow: 1, justifyContent: "center", padding: 28, backgroundColor: "#0a0a0a" },
  logo: { fontSize: 42, fontWeight: "900", color: "#ff6a00", textAlign: "center", marginBottom: 8 },
  sub: { color: "#a3a3a3", textAlign: "center", marginBottom: 16 },
  errorText: { color: "#ff3b30", textAlign: "center", marginBottom: 12, fontSize: 14, fontWeight: "600" },
  phoneRow: { flexDirection: "row", marginBottom: 12, gap: 8 },
  codeBtn: {
    backgroundColor: "#141414", borderWidth: 1, borderColor: "#2a2a2a",
    borderRadius: 10, paddingHorizontal: 12, justifyContent: "center", minWidth: 100,
  },
  codeText: { color: "#fff", fontWeight: "600", fontSize: 14 },
  phoneInput: {
    flex: 1, backgroundColor: "#141414", borderWidth: 1, borderColor: "#2a2a2a",
    borderRadius: 10, padding: 14, color: "#fff",
  },
  codeList: {
    backgroundColor: "#141414", borderRadius: 10, borderWidth: 1, borderColor: "#2a2a2a",
    marginBottom: 12, overflow: "hidden",
  },
  searchCode: {
    borderBottomWidth: 1, borderBottomColor: "#2a2a2a", padding: 12, color: "#fff",
  },
  codeItem: { paddingVertical: 12, paddingHorizontal: 14, borderBottomWidth: 1, borderBottomColor: "#2a2a2a" },
  codeItemText: { color: "#fff", fontSize: 14 },
  input: {
    backgroundColor: "#141414", borderWidth: 1, borderColor: "#2a2a2a",
    borderRadius: 10, padding: 14, color: "#fff", marginBottom: 12,
  },
  btn: { backgroundColor: "#ff6a00", borderRadius: 10, padding: 14, alignItems: "center", marginTop: 6 },
  btnT: { color: "#fff", fontWeight: "700", fontSize: 16 },
  link: { color: "#a3a3a3", textAlign: "center" },
  orange: { color: "#ff6a00", fontWeight: "700" },
});
