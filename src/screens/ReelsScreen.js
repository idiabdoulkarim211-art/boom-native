import React, { useState } from "react";
import {
  View, Text, Image, FlatList, Dimensions, StyleSheet,
  TouchableOpacity, StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../theme/colors";
import { reels } from "../data/mock";

const { height, width } = Dimensions.get("window");

export default function ReelsScreen() {
  const [liked, setLiked] = useState({});

  const renderItem = ({ item }) => {
    const isLiked = !!liked[item.id];
    return (
      <View style={styles.reel}>
        <Image source={{ uri: item.image }} style={styles.image} />
        <View style={styles.side}>
          <TouchableOpacity
            style={styles.sideBtn}
            onPress={() => setLiked((s) => ({ ...s, [item.id]: !s[item.id] }))}
          >
            <Ionicons name={isLiked ? "heart" : "heart-outline"} size={30} color={isLiked ? colors.danger : "#fff"} />
            <Text style={styles.sideText}>{(item.likes / 1000).toFixed(1)}K</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.sideBtn}>
            <Ionicons name="chatbubble-outline" size={28} color="#fff" />
            <Text style={styles.sideText}>{item.comments}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.sideBtn}>
            <Ionicons name="paper-plane-outline" size={28} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.sideBtn}>
            <Ionicons name="ellipsis-vertical" size={22} color="#fff" />
          </TouchableOpacity>
        </View>
        <View style={styles.bottom}>
          <View style={styles.userRow}>
            <Image source={{ uri: item.avatar }} style={styles.avatar} />
            <Text style={styles.username}>{item.username}</Text>
            <TouchableOpacity style={styles.follow}>
              <Text style={styles.followText}>Suivre</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.caption}>{item.caption}</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#000" }}>
      <StatusBar barStyle="light-content" />
      <Text style={styles.title}>Reels</Text>
      <FlatList
        data={reels}
        keyExtractor={(i) => i.id}
        renderItem={renderItem}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        snapToInterval={height}
        decelerationRate="fast"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    position: "absolute",
    top: 50,
    left: 16,
    zIndex: 10,
    color: "#fff",
    fontSize: 20,
    fontWeight: "800",
  },
  reel: { width, height, backgroundColor: "#111" },
  image: { width: "100%", height: "100%", resizeMode: "cover" },
  side: { position: "absolute", right: 12, bottom: 140, alignItems: "center", gap: 18 },
  sideBtn: { alignItems: "center" },
  sideText: { color: "#fff", fontSize: 12, fontWeight: "600", marginTop: 2 },
  bottom: { position: "absolute", left: 12, right: 70, bottom: 90 },
  userRow: { flexDirection: "row", alignItems: "center", marginBottom: 8 },
  avatar: { width: 32, height: 32, borderRadius: 16, borderWidth: 1.5, borderColor: "#fff" },
  username: { color: "#fff", fontWeight: "700", marginLeft: 8 },
  follow: { borderWidth: 1, borderColor: "#fff", borderRadius: 8, paddingHorizontal: 10, paddingVertical: 3, marginLeft: 8 },
  followText: { color: "#fff", fontWeight: "600", fontSize: 12 },
  caption: { color: "#fff", fontSize: 14 },
});
