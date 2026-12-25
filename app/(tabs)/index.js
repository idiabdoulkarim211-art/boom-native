import React, { useState } from "react";
import {
  View, Text, Image, ScrollView, TouchableOpacity, StyleSheet,
  Dimensions, RefreshControl, Linking, Alert,
} from "react-native";
import { injectAds } from "../../src/services/ads";
import AdBanner from "../../src/components/AdBanner";

const { width } = Dimensions.get("window");

const STORIES = [
  { id: "1", name: "Vous", uri: "https://i.pravatar.cc/150?img=12", own: true },
  { id: "2", name: "aya", uri: "https://i.pravatar.cc/150?img=5" },
  { id: "3", name: "damso", uri: "https://i.pravatar.cc/150?img=33" },
  { id: "4", name: "niska", uri: "https://i.pravatar.cc/150?img=15" },
  { id: "5", name: "gims", uri: "https://i.pravatar.cc/150?img=68" },
];

const POSTS = [
  {
    id: "p1",
    user: "aya_nakamura",
    avatar: "https://i.pravatar.cc/150?img=5",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
    caption: "Sunset vibes 🌅 #BOOM",
    likes: 12840,
  },
  {
    id: "p2",
    user: "damso_off",
    avatar: "https://i.pravatar.cc/150?img=33",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800",
    caption: "Nouvelle session 🎙️",
    likes: 45200,
  },
  {
    id: "p3",
    user: "niska",
    avatar: "https://i.pravatar.cc/150?img=15",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
    caption: "Abidjan forever 🇨🇮",
    likes: 22100,
  },
];

export default function Home() {
  const [liked, setLiked] = useState({});
  const [refreshing, setRefreshing] = useState(false);
  const [items, setItems] = useState(() => injectAds(POSTS, 2));

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setItems(injectAds(POSTS, 2));
      setRefreshing(false);
    }, 600);
  };

  const openAd = async (ad) => {
    try {
      if (ad.link && ad.link.startsWith("http")) {
        await Linking.openURL(ad.link);
      } else {
        Alert.alert(ad.sponsor || "Publicité", ad.caption || "");
      }
    } catch (_) {
      Alert.alert("Publicité", ad.sponsor || "BOOM");
    }
  };

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Text style={styles.logo}>BOOM</Text>
        <Text style={styles.hi}>♡   ✈</Text>
      </View>

      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#ff6a00" />
        }
      >
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.stories}>
          {STORIES.map((s) => (
            <View key={s.id} style={styles.story}>
              <View style={[styles.ring, s.own && styles.ringOwn]}>
                <Image source={{ uri: s.uri }} style={styles.avatar} />
              </View>
              <Text style={styles.storyName} numberOfLines={1}>{s.name}</Text>
            </View>
          ))}
        </ScrollView>

        {items.map((item) => {
          if (item.type === "ad") {
            return (
              <View key={item.id} style={styles.post}>
                <View style={styles.postHead}>
                  <Image source={{ uri: item.avatar }} style={styles.postAv} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.postUser}>{item.sponsor}</Text>
                    <Text style={styles.sponsored}>Sponsorisé</Text>
                  </View>
                  <Text style={styles.adTag}>Pub</Text>
                </View>
                <Image source={{ uri: item.image }} style={styles.postImg} />
                <Text style={styles.caption}>{item.caption}</Text>
                <TouchableOpacity style={styles.cta} onPress={() => openAd(item)}>
                  <Text style={styles.ctaText}>{item.cta || "En savoir plus"}</Text>
                </TouchableOpacity>
              </View>
            );
          }

          return (
            <View key={item.id} style={styles.post}>
              <View style={styles.postHead}>
                <Image source={{ uri: item.avatar }} style={styles.postAv} />
                <Text style={styles.postUser}>{item.user}</Text>
              </View>
              <Image source={{ uri: item.image }} style={styles.postImg} />
              <View style={styles.actions}>
                <TouchableOpacity onPress={() => setLiked((x) => ({ ...x, [item.id]: !x[item.id] }))}>
                  <Text style={{ fontSize: 24 }}>{liked[item.id] ? "❤️" : "🤍"}</Text>
                </TouchableOpacity>
                <Text style={{ fontSize: 22, marginLeft: 14 }}>💬</Text>
                <Text style={{ fontSize: 22, marginLeft: 14 }}>📤</Text>
              </View>
              <Text style={styles.likes}>
                {(item.likes + (liked[item.id] ? 1 : 0)).toLocaleString()} J'aime
              </Text>
              <Text style={styles.caption}>
                <Text style={{ fontWeight: "700" }}>{item.user} </Text>
                {item.caption}
              </Text>
            </View>
          );
        })}
        <View style={{ height: 30 }} />
      </ScrollView>
      <AdBanner />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 48 },
  header: {
    flexDirection: "row", justifyContent: "space-between", alignItems: "center",
    paddingHorizontal: 14, paddingBottom: 10, borderBottomWidth: 1, borderBottomColor: "#2a2a2a",
  },
  logo: { color: "#ff6a00", fontSize: 28, fontWeight: "900" },
  hi: { color: "#fff", fontSize: 18 },
  stories: { paddingVertical: 12, paddingLeft: 10, borderBottomWidth: 1, borderBottomColor: "#2a2a2a" },
  story: { alignItems: "center", marginRight: 14, width: 72 },
  ring: { padding: 2, borderRadius: 40, borderWidth: 2, borderColor: "#ff6a00" },
  ringOwn: { borderColor: "#444" },
  avatar: { width: 60, height: 60, borderRadius: 30 },
  storyName: { color: "#fff", fontSize: 11, marginTop: 4 },
  post: { marginBottom: 16 },
  postHead: { flexDirection: "row", alignItems: "center", padding: 10, gap: 10 },
  postAv: { width: 32, height: 32, borderRadius: 16 },
  postUser: { color: "#fff", fontWeight: "700", flex: 1 },
  sponsored: { color: "#a3a3a3", fontSize: 11 },
  adTag: {
    color: "#ff6a00", fontSize: 11, fontWeight: "700",
    borderWidth: 1, borderColor: "#ff6a00", borderRadius: 4, paddingHorizontal: 6, paddingVertical: 2,
  },
  postImg: { width: width, height: width, backgroundColor: "#111" },
  actions: { flexDirection: "row", paddingHorizontal: 12, paddingTop: 10 },
  likes: { color: "#fff", fontWeight: "700", paddingHorizontal: 12, marginTop: 6 },
  caption: { color: "#fff", paddingHorizontal: 12, marginTop: 4 },
  cta: {
    marginHorizontal: 12, marginTop: 10, backgroundColor: "#ff6a00",
    borderRadius: 8, paddingVertical: 10, alignItems: "center",
  },
  ctaText: { color: "#fff", fontWeight: "700" },
});
