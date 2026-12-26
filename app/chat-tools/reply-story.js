import React, { useState } from "react";
import { View, Text, Image, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";
export default function ReplyStory() {
  const [t, setT] = useState("");
  return (
    <View style={styles.root}>
      <Image source={{ uri: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800" }} style={styles.story} />
      <Text style={styles.logo}>⚡ Repondre a la story</Text>
      <View style={styles.bar}>
        <TextInput style={styles.input} placeholder="Message..." placeholderTextColor="#aaa" value={t} onChangeText={setT} />
        <TouchableOpacity style={styles.send} onPress={() => router.back()}><Text style={{ color: "#fff", fontWeight: "800" }}>Envoyer</Text></TouchableOpacity>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#000" },
  story: { flex: 1 },
  logo: { position: "absolute", top: 52, left: 16, color: "#ff6a00", fontWeight: "900" },
  bar: { flexDirection: "row", padding: 12, gap: 8, backgroundColor: "#0a0a0a" },
  input: { flex: 1, borderWidth: 1, borderColor: "#333", borderRadius: 22, paddingHorizontal: 14, color: "#fff" },
  send: { backgroundColor: "#ff6a00", borderRadius: 22, paddingHorizontal: 16, justifyContent: "center" },
});
