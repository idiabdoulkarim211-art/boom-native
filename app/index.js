import React, { useEffect, useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  Alert, ActivityIndicator, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Index() {
  const [ready, setReady] = useState(false);
  const [mode, setMode] = useState("login");
  const [loading, setLoading] = useState(false);
  const [loggedUser, setLoggedUser] = useState(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const v = await AsyncStorage.getItem("boom-logged");
        const rawUser = await AsyncStorage.getItem("boom-user");
        if (v === "true" && rawUser) {
          setLoggedUser(JSON.parse(rawUser));
        }
      } catch (e) {}
      setReady(true);
    })();
  }, []);

  const goApp = async (u) => {
    await AsyncStorage.setItem("boom-logged", "true");
    setLoggedUser(u);
  };

  const logout = async () => {
    await AsyncStorage.removeItem("boom-logged");
    await AsyncStorage.removeItem("boom-user");
    setLoggedUser(null);
    setPassword("");
  };

  const onLogin = async () => {
    if (!email.trim() || !password) {
      Alert.alert("Erreur", "Remplis tous les champs");
      return;
    }
    setLoading(true);
    try {
      const mail = email.includes("@")
        ? email.trim().toLowerCase()
        : email.replace(/\D/g, "") + "@boom.app";
      const raw = await AsyncStorage.getItem("boom-users");
      const users = raw ? JSON.parse(raw) : [];
      const u = users.find(
        (x) =>
          (x.email === mail || x.username === email.trim()) &&
          x.password === password
      );
      if (!u) {
        Alert.alert("Connexion", "Identifiants incorrects. Inscris-toi d'abord.");
        setLoading(false);
        return;
      }
      await AsyncStorage.setItem("boom-user", JSON.stringify(u));
      await goApp(u);
    } catch (e) {
      Alert.alert("Erreur", "Connexion impossible");
    } finally {
      setLoading(false);
    }
  };

  const onRegister = async () => {
    if (!email.trim() || !fullName.trim() || !username.trim() || !password) {
      Alert.alert("Erreur", "Remplis tous les champs");
      return;
    }
    if (password.length < 6) {
      Alert.alert("Erreur", "Mot de passe min. 6 caracteres");
      return;
    }
    setLoading(true);
    try {
      const mail = email.includes("@")
        ? email.trim().toLowerCase()
        : email.replace(/\D/g, "") + "@boom.app";
      const raw = await AsyncStorage.getItem("boom-users");
      const users = raw ? JSON.parse(raw) : [];
      if (users.some((u) => u.email === mail || u.username === username.trim())) {
        Alert.alert("Compte", "Ce compte existe deja. Connecte-toi.");
        setLoading(false);
        return;
      }
      const u = {
        email: mail,
        password,
        username: username.trim(),
        fullName: fullName.trim(),
      };
      users.push(u);
      await AsyncStorage.setItem("boom-users", JSON.stringify(users));
      await AsyncStorage.setItem("boom-user", JSON.stringify(u));
      await goApp(u);
    } catch (e) {
      Alert.alert("Erreur", "Inscription impossible");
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

  if (loggedUser) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.box}>
          <Text style={styles.logo}>BOOM</Text>
          <Text style={styles.sub}>Bienvenue @{loggedUser.username} 🎉</Text>
          <Text style={styles.sub}>{loggedUser.fullName} • {loggedUser.email}</Text>
          <Text style={styles.sub}>Ton feed arrive ici</Text>
          <TouchableOpacity style={styles.btn} onPress={logout}>
            <Text style={styles.btnT}>Deconnexion</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView contentContainerStyle={styles.box} keyboardShouldPersistTaps="handled">
          <Text style={styles.logo}>BOOM</Text>
          <Text style={styles.sub}>
            {mode === "login" ? "Connecte-toi pour continuer" : "Cree un compte"}
          </Text>

          <TextInput
            style={styles.input}
            placeholder="E-mail ou telephone"
            placeholderTextColor="#a3a3a3"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />

          {mode === "register" && (
            <>
              <TextInput
                style={styles.input}
                placeholder="Nom complet"
                placeholderTextColor="#a3a3a3"
                value={fullName}
                onChangeText={setFullName}
              />
              <TextInput
                style={styles.input}
                placeholder="Nom d'utilisateur"
                placeholderTextColor="#a3a3a3"
                autoCapitalize="none"
                value={username}
                onChangeText={setUsername}
              />
            </>
          )}

          <TextInput
            style={styles.input}
            placeholder="Mot de passe"
            placeholderTextColor="#a3a3a3"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity
            style={styles.btn}
            onPress={mode === "login" ? onLogin : onRegister}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.btnT}>
                {mode === "login" ? "Se connecter" : "S'inscrire"}
              </Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setMode(mode === "login" ? "register" : "login")}
            style={{ marginTop: 20 }}
          >
            <Text style={styles.link}>
              {mode === "login" ? (
                <>
                  Pas de compte ?{" "}
                  <Text style={styles.linkOrange}>Inscris-toi</Text>
                </>
              ) : (
                <>
                  Tu as un compte ?{" "}
                  <Text style={styles.linkOrange}>Connecte-toi</Text>
                </>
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
  center: {
    flex: 1,
    backgroundColor: "#0a0a0a",
    justifyContent: "center",
    alignItems: "center",
  },
  box: {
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
  linkOrange: { color: "#ff6a00", fontWeight: "700" },
});