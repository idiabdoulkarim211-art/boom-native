import React from "react";
import { View, TextInput, FlatList, Image, StyleSheet, Dimensions } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../theme/colors";
import { posts } from "../data/mock";

const size = Dimensions.get("window").width / 3 - 1;

export default function ExploreScreen() {
  const data = [...posts, ...posts, ...posts];
  return (
    <View style={styles.container}>
      <View style={styles.search}>
        <Ionicons name="search" size={18} color={colors.muted} />
        <TextInput placeholder="Rechercher" placeholderTextColor={colors.muted} style={styles.input} />
      </View>
      <FlatList
        data={data}
        numColumns={3}
        keyExtractor={(_, i) => String(i)}
        renderItem={({ item }) => <Image source={{ uri: item.image }} style={styles.img} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, paddingTop: 48 },
  search: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1a1a1a",
    margin: 12,
    borderRadius: 12,
    paddingHorizontal: 12,
    gap: 8,
  },
  input: { flex: 1, color: colors.text, paddingVertical: 10, fontSize: 15 },
  img: { width: size, height: size, margin: 0.5, backgroundColor: "#111" },
});
