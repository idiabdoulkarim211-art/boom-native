import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { colors } from "../theme/colors";
import { currentUser, posts } from "../data/mock";

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.topBar}>
        <Text style={styles.username}>{currentUser.username} ▾</Text>
        <View style={{ flexDirection: "row", gap: 16 }}>
          <Ionicons name="add-circle-outline" size={26} color={colors.text} />
          <TouchableOpacity onPress={() => router.push("/settings")}>
          <Ionicons name="menu-outline" size={28} color={colors.text} />
        </TouchableOpacity>
        </View>
      </View>

      <View style={styles.row}>
        <Image source={{ uri: currentUser.avatar }} style={styles.avatar} />
        <View style={styles.stats}>
          <View style={styles.stat}><Text style={styles.statN}>{currentUser.posts}</Text><Text style={styles.statL}>publications</Text></View>
          <View style={styles.stat}><Text style={styles.statN}>{currentUser.followers}</Text><Text style={styles.statL}>followers</Text></View>
          <View style={styles.stat}><Text style={styles.statN}>{currentUser.following}</Text><Text style={styles.statL}>suivi(e)s</Text></View>
        </View>
      </View>

      <Text style={styles.name}>{currentUser.fullName}</Text>
      <Text style={styles.bio}>{currentUser.bio}</Text>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.btn}><Text style={styles.btnT}>Modifier le profil</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btn}><Text style={styles.btnT}>Partager le profil</Text></TouchableOpacity>
        <TouchableOpacity style={[styles.btn, { flex: 0, paddingHorizontal: 12 }]}>
          <Ionicons name="person-add-outline" size={18} color={colors.text} />
        </TouchableOpacity>
      </View>

      <View style={styles.grid}>
        {posts.map((p) => (
          <Image key={p.id} source={{ uri: p.image }} style={styles.gridImg} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  topBar: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 14, paddingTop: 50 },
  username: { color: colors.text, fontSize: 20, fontWeight: "700" },
  row: { flexDirection: "row", alignItems: "center", paddingHorizontal: 14, marginBottom: 12 },
  avatar: { width: 86, height: 86, borderRadius: 43, borderWidth: 1, borderColor: colors.border },
  stats: { flex: 1, flexDirection: "row", justifyContent: "space-around" },
  stat: { alignItems: "center" },
  statN: { color: colors.text, fontWeight: "800", fontSize: 18 },
  statL: { color: colors.text, fontSize: 12 },
  name: { color: colors.text, fontWeight: "700", paddingHorizontal: 14 },
  bio: { color: colors.text, paddingHorizontal: 14, marginTop: 4, lineHeight: 20 },
  actions: { flexDirection: "row", gap: 6, padding: 14 },
  btn: { flex: 1, backgroundColor: "#262626", borderRadius: 10, paddingVertical: 8, alignItems: "center" },
  btnT: { color: colors.text, fontWeight: "600", fontSize: 13 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 1 },
  gridImg: { width: "33.1%", aspectRatio: 1, backgroundColor: "#111" },
});
