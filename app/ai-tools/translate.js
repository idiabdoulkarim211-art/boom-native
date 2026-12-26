import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
const LANGS = ["Francais", "Hausa", "English", "Arabe", "Zarma", "Bambara", "Wolof", "Espanol"];
export default function Translate() {
  const [text, setText] = useState("");
  const [lang, setLang] = useState("Hausa");
  return (
    <View style={styles.root}>
      <Text style={styles.logo}>⚡ Traduction auto</Text>
      <TextInput style={styles.input} multiline placeholder="Texte a traduire..." placeholderTextColor="#666" value={text} onChangeText={setText} />
      <View style={styles.langs}>{LANGS.map((l) => (
        <TouchableOpacity key={l} style={[styles.chip, lang === l && styles.chipOn]} onPress={() => setLang(l)}>
          <Text style={{ color: "#fff", fontSize: 12 }}>{l}</Text>
        </TouchableOpacity>
      ))}</View>
      <View style={styles.out}><Text style={{ color: "#fff" }}>{text ? `[${lang}] ${text}` : "Traduction ici"}</Text></View>
      <TouchableOpacity style={styles.btn} onPress={() => router.back()}><Text style={styles.btnT}>OK</Text></TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 52, paddingHorizontal: 16 },
  logo: { color: "#ff6a00", fontWeight: "900", fontSize: 20, marginBottom: 12 },
  input: { backgroundColor: "#141414", borderRadius: 12, minHeight: 100, padding: 12, color: "#fff", textAlignVertical: "top" },
  langs: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginVertical: 12 },
  chip: { backgroundColor: "#1a1a1a", borderRadius: 16, paddingHorizontal: 10, paddingVertical: 6 },
  chipOn: { backgroundColor: "#ff6a00" },
  out: { backgroundColor: "#141414", borderRadius: 12, padding: 14, minHeight: 80 },
  btn: { marginTop: 16, backgroundColor: "#ff6a00", borderRadius: 12, padding: 14, alignItems: "center" },
  btnT: { color: "#fff", fontWeight: "800" },
});
