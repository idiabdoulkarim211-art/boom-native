import React, { useEffect, useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  Alert, ActivityIndicator, Platform, KeyboardAvoidingView, ScrollView
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Home() {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);
  const [loggedUser, setLoggedUser] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const s = await AsyncStorage.getItem("boom-session");
        if (s) setLoggedUser(JSON.parse(s));
      } catch (e) {}
      setReady(true);
    })();
  }, []);

  const goApp = async (user) => {
    await AsyncStorage.setItem("boom-session", JSON.stringify(user));
    await AsyncStorage.setItem("boom-logged", "true");
    setLoggedUser(user);
  };

  const logout = async () => {
    await AsyncStorage.removeItem("boom-session");
    await AsyncStorage.removeItem("boom-logged");
    setLoggedUser(null);
    setPassword("");
  };

  const handleSubmit = async () => {
    setError("");
    const mail = email.trim().toLowerCase();
    const pseudo = username.trim().toLowerCase();

    if (mode === "register") {
      if (!name.trim()) return setError("Entre ton nom complet");
      if (pseudo.length < 3) return setError("Username trop court (min 3)");
      if (!/^\S+@\S+\.\S+$/.test(mail)) return setError("Email invalide");
      if (password.length < 6) return setError("Mot de passe trop court (min 6)");
    } else {
      if (!mail || !password) return setError("Remplis email et mot de passe");
    }

    setLoading(true);
    try {
      const raw = await AsyncStorage.getItem("boom-users");
      const users = raw ? JSON.parse(raw) : [];

      if (mode === "register") {
        if (users.find(u => u.email === mail)) {
          setLoading(false);
          return setError("Cet email existe deja. Connecte-toi.");
        }
        if (users.find(u => u.username === pseudo)) {
          setLoading(false);
          return setError("Ce username est deja pris.");
        }
        const newUser = { name: name.trim(), username: pseudo, email: mail, password };
        users.push(newUser);
        await AsyncStorage.setItem("boom-users", JSON.stringify(users));
        setLoading(false);
        await goApp({ name: newUser.name, username: newUser.username, email: newUser.email });
        Alert.alert("Bienvenue sur BOOM", "Compte cree !");
      } else {
        const found = users.find(u => u.email === mail);
        if (!found) {
          setLoading(false);
          return setError("Compte introuvable. Inscris-toi.");
        }
        if (found.password !== password) {
          setLoading(false);
          return setError("Mot de passe incorrect.");
        }
        setLoading(false);
        await goApp({ name: found.name, username: found.username, email: found.email });
      }
    } catch (e) {
      setLoading(false);
      setError("Erreur, reessaie.");
    }
  };

  if (!ready) {
    return <View style={styles.container} />;
  }

  if (loggedUser) {
    return (
      <View style={styles.center}>
        <Text style={styles.logo}>BOOM</Text>
        <Text style={styles.tagline}>Bienvenue @{loggedUser.username} 🎉</Text>
        <Text style={styles.tagline}>{loggedUser.email}</Text>
        <Text style={styles.tagline}>Ton feed arrive ici</Text>
        <TouchableOpacity style={styles.btn} onPress={logout}>
          <Text style={styles.btnT}>Deconnexion</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView contentContainerStyle={styles.center} keyboardShouldPersistTaps="handled">
          <Text style={styles.logo}>B<Text style={styles.orange}>O</Text>OM</Text>
          <Text style={styles.tagline}>
            {mode === "login" ? "Connecte-toi pour continuer" : "Cree ton compte BOOM"}
          </Text>

          {mode === "register" && (
            <>
              <TextInput style={styles.input} placeholder="Nom complet" placeholderTextColor="#777" value={name} onChangeText={setName} />
              <TextInput style={styles.input} placeholder="Username (ex: ali22)" placeholderTextColor="#777" value={username} onChangeText={setUsername} autoCapitalize="none" />
            </>
          )}

          <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#777" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
          <TextInput style={styles.input} placeholder="Mot de passe" placeholderTextColor="#777" value={password} onChangeText={setPassword} secureTextEntry />

          {!!error && <Text style={styles.err}>{error}</Text>}

          <TouchableOpacity style={styles.btn} onPress={handleSubmit} disabled={loading}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnT}>{mode === "login" ? "Se connecter" : "S'inscrire"}</Text>}
          </TouchableOpacity>

          <TouchableOpacity onPress={() => { setError(""); setMode(mode === "login" ? "register" : "login"); }}>
            <Text style={styles.link}>
              {mode === "login" ? "Pas de compte ? " : "Deja un compte ? "}
              <Text style={styles.linkOrange}>{mode === "login" ? "Inscris-toi" : "Connecte-toi"}</Text>
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  center: { flexGrow: 1, justifyContent: "center", padding: 24 },
  logo: { fontSize: 42, fontWeight: "900", color: "#fff", textAlign: "center", letterSpacing: 1 },
  orange: { color: "#ff6a00" },
  tagline: { color: "#a3a3a3", textAlign: "center", marginTop: 8, marginBottom: 24, fontSize: 15 },
  input: { backgroundColor: "#111", color: "#fff", borderWidth: 1, borderColor: "#222", borderRadius: 12, padding: 16, fontSize: 16, marginBottom: 12 },
  btn: { backgroundColor: "#ff6a00", padding: 16, borderRadius: 12, alignItems: "center", marginTop: 8 },
  btnT: { color: "#fff", fontWeight: "700", fontSize: 16 },
  link: { color: "#a3a3a3", textAlign: "center", marginTop: 20, fontSize: 15 },
  linkOrange: { color: "#ff6a00", fontWeight: "700" },
  err: { color: "#ff4444", textAlign: "center", marginBottom: 12 },
});