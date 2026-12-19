import React, { useState } from "react";
import { View, Text, Switch, TouchableOpacity, StyleSheet, ScrollView, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../theme/colors";
import { supabase } from "../lib/supabase";

function Row({ label, value, onPress, danger }) {
  return (
    <TouchableOpacity style={styles.row} onPress={onPress}>
      <Text style={[styles.label, danger && { color: colors.danger }]}>{label}</Text>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
        {value ? <Text style={styles.value}>{value}</Text> : null}
        <Ionicons name="chevron-forward" size={18} color={colors.muted} />
      </View>
    </TouchableOpacity>
  );
}

export default function SettingsScreen() {
  const [privateAcc, setPrivate] = useState(false);
  const [push, setPush] = useState(true);

  const logout = async () => {
    try { await supabase.auth.signOut(); } catch (_) {}
    await AsyncStorage.removeItem("boom-logged");
    router.replace("/");
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Paramètres</Text>

      <Text style={styles.section}>Compte</Text>
      <Row label="Modifier le profil" onPress={() => Alert.alert("Profil", "Écran modifier profil")} />
      <Row label="Mot de passe et sécurité" onPress={() => Alert.alert("Sécurité", "Bientôt")} />

      <Text style={styles.section}>Confidentialité</Text>
      <View style={styles.row}>
        <Text style={styles.label}>Compte privé</Text>
        <Switch value={privateAcc} onValueChange={setPrivate} trackColor={{ true: colors.primary }} />
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Notifications push</Text>
        <Switch value={push} onValueChange={setPush} trackColor={{ true: colors.primary }} />
      </View>

      <Text style={styles.section}>À propos</Text>
      <Row label="Conditions d'utilisation" onPress={() => Alert.alert("Conditions", "Conditions BOOM — 2026")} />
      <Row label="Politique de confidentialité" onPress={() => Alert.alert("Confidentialité", "Politique BOOM — 2026")} />
      <Row label="Version" value="1.0.0" />

      <Row label="Se déconnecter" danger onPress={logout} />
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, paddingTop: 48 },
  title: { color: colors.text, fontSize: 22, fontWeight: "800", paddingHorizontal: 16, marginBottom: 16 },
  section: { color: colors.muted, fontSize: 12, fontWeight: "700", paddingHorizontal: 16, marginTop: 18, marginBottom: 6, textTransform: "uppercase" },
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: colors.border },
  label: { color: colors.text, fontSize: 16 },
  value: { color: colors.muted, fontSize: 14 },
});
