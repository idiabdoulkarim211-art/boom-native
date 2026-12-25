import React from "react";
import { View, Text, TextInput, FlatList, Image, StyleSheet, Dimensions } from "react-native";

const size = Dimensions.get("window").width / 3 - 2;
const IMGS = [
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
  "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400",
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400",
  "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=400",
  "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=400",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=400",
  "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400",
  "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400",
  "https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=400",
];

export default function Explore() {
  return (
    <View style={styles.root}>
      <View style={styles.search}>
        <TextInput
          placeholder="Rechercher"
          placeholderTextColor="#a3a3a3"
          style={styles.input}
        />
      </View>
      <FlatList
        data={IMGS}
        numColumns={3}
        keyExtractor={(_, i) => String(i)}
        renderItem={({ item }) => (
          <Image source={{ uri: item }} style={styles.img} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 48 },
  search: {
    margin: 12, backgroundColor: "#1a1a1a", borderRadius: 12, paddingHorizontal: 14,
  },
  input: { color: "#fff", paddingVertical: 12, fontSize: 15 },
  img: { width: size, height: size, margin: 1, backgroundColor: "#111" },
});
