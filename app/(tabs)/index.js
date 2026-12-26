import React, { useRef, useState, useCallback } from "react";
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  StatusBar,
  Platform,
} from "react-native";
import { router } from "expo-router";

const { width: W, height: H } = Dimensions.get("window");
// hauteur utile (barre tabs ~62 + safe)
const TAB_H = 62;
const VIDEO_H = H - TAB_H;

const VIDEOS = [
  {
    id: "1",
    uri: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1080",
    user: "lea.martin",
    avatar: "https://i.pravatar.cc/150?img=5",
    desc: "Ce moment 🔥 soleil sur Paris",
    tags: "#boom #paris #sunset",
    music: "Midnight Drive — NOVA",
    likes: "48,2 k",
    comments: "1 204",
    shares: "8 731",
    live: false,
  },
  {
    id: "2",
    uri: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1080",
    user: "hugo.rides",
    avatar: "https://i.pravatar.cc/150?img=33",
    desc: "Session du soir 🛹 on ne lache rien",
    tags: "#skate #boomnation",
    music: "Son original — hugo.rides",
    likes: "128 k",
    comments: "3 421",
    shares: "12,1 k",
    live: false,
  },
  {
    id: "3",
    uri: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1080",
    user: "maya.k",
    avatar: "https://i.pravatar.cc/150?img=9",
    desc: "Concert Live — Boom Session 2025",
    tags: "#live #concert #boom",
    music: "Afro Vibes — DJ Boom",
    likes: "256 k",
    comments: "8 902",
    shares: "45,3 k",
    live: true,
  },
  {
    id: "4",
    uri: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=1080",
    user: "noah.d",
    avatar: "https://i.pravatar.cc/150?img=15",
    desc: "Energie pure ⚡ nouveau clip",
    tags: "#music #boom #clip",
    music: "Energy — Boom Beats",
    likes: "89,4 k",
    comments: "2 110",
    shares: "6 540",
    live: false,
  },
];

function SideBtn({ children, label, onPress }) {
  return (
    <TouchableOpacity style={styles.sideBtn} onPress={onPress} activeOpacity={0.7}>
      {children}
      {label ? <Text style={styles.sideLabel}>{label}</Text> : null}
    </TouchableOpacity>
  );
}

function VideoPage({ item, active }) {
  const [liked, setLiked] = useState(false);

  return (
    <View style={styles.page}>
      {/* Media fullscreen */}
      <Image source={{ uri: item.uri }} style={styles.media} resizeMode="cover" />
      <View style={styles.dim} />

      {/* Top bar */}
      <View style={styles.topBar}>
        <Text style={styles.topLogo}>⚡BOOM</Text>
        <View style={styles.topTabs}>
          <TouchableOpacity onPress={() => router.push("/stories")}><Text style={styles.topMuted}>LIVE</Text></TouchableOpacity>
          <Text style={styles.topActive}>Pour toi</Text>
          <Text style={styles.topMuted}>Abonnements</Text>
        </View>
        <View style={{ flexDirection: "row", gap: 10, alignItems: "center" }}>
          <TouchableOpacity onPress={() => router.push("/notifications")}>
            <Text style={styles.search}>🔔</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push("/(tabs)/explore")}>
            <Text style={styles.search}>🔍</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Right actions */}
      <View style={styles.rightCol}>
        <View style={styles.avatarWrap}>
          <Image source={{ uri: item.avatar }} style={styles.avatar} />
          <View style={styles.followPlus}>
            <Text style={styles.plusT}>+</Text>
          </View>
        </View>

        <SideBtn label={item.likes} onPress={() => setLiked(!liked)}>
          <Text style={{ fontSize: 32 }}>{liked ? "❤️" : "🤍"}</Text>
        </SideBtn>

        <SideBtn label={item.comments} onPress={() => router.push("/social/comments")}>
          <Text style={{ fontSize: 30 }}>💬</Text>
        </SideBtn>

        <SideBtn label={item.shares} onPress={() => router.push("/social/share")}>
          <Text style={{ fontSize: 28 }}>↗️</Text>
        </SideBtn>

        <View style={styles.discWrap}>
          <Image source={{ uri: item.avatar }} style={[styles.disc, active && styles.discSpin]} />
        </View>
      </View>

      {/* Bottom left info */}
      <View style={styles.bottomLeft}>
        {item.live ? (
          <View style={styles.liveBadge}>
            <Text style={styles.liveT}>● LIVE</Text>
          </View>
        ) : null}
        <Text style={styles.username}>@{item.user}</Text>
        <Text style={styles.desc} numberOfLines={2}>
          {item.desc}
        </Text>
        <Text style={styles.tags}>{item.tags}</Text>
        <View style={styles.musicRow}>
          <Text style={styles.musicIcon}>🎵</Text>
          <Text style={styles.music} numberOfLines={1}>
            {item.music}
          </Text>
        </View>
      </View>
    </View>
  );
}

export default function HomeFeed() {
  const [index, setIndex] = useState(0);
  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems?.length > 0 && viewableItems[0].index != null) {
      setIndex(viewableItems[0].index);
    }
  }).current;
  const viewConfig = useRef({ viewAreaCoveragePercentThreshold: 80 }).current;

  const renderItem = useCallback(
    ({ item, index: i }) => <VideoPage item={item} active={i === index} />,
    [index]
  );

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <FlatList
        data={VIDEOS}
        keyExtractor={(v) => v.id}
        renderItem={renderItem}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        snapToInterval={VIDEO_H}
        snapToAlignment="start"
        decelerationRate="fast"
        disableIntervalMomentum
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewConfig}
        getItemLayout={(_, i) => ({ length: VIDEO_H, offset: VIDEO_H * i, index: i })}
        windowSize={3}
        initialNumToRender={1}
        maxToRenderPerBatch={2}
        removeClippedSubviews
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#000",
  },
  page: {
    width: W,
    height: VIDEO_H,
    backgroundColor: "#000",
    overflow: "hidden",
  },
  media: {
    ...StyleSheet.absoluteFillObject,
    width: W,
    height: VIDEO_H,
  },
  dim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.15)",
  },
  topBar: {
    position: "absolute",
    top: Platform.OS === "ios" ? 52 : 36,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    zIndex: 10,
  },
  topLogo: {
    color: "#ff6a00",
    fontWeight: "900",
    fontSize: 14,
    marginRight: 8,
  },
  topTabs: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    gap: 16,
  },
  topActive: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 15,
    borderBottomWidth: 2,
    borderBottomColor: "#fff",
    paddingBottom: 2,
  },
  topMuted: {
    color: "rgba(255,255,255,0.55)",
    fontWeight: "600",
    fontSize: 15,
  },
  search: {
    fontSize: 18,
    marginLeft: 8,
  },
  rightCol: {
    position: "absolute",
    right: 10,
    bottom: 100,
    alignItems: "center",
    zIndex: 10,
    gap: 18,
  },
  avatarWrap: {
    marginBottom: 4,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: "#fff",
  },
  followPlus: {
    position: "absolute",
    bottom: -6,
    alignSelf: "center",
    left: 14,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#ff6a00",
    alignItems: "center",
    justifyContent: "center",
  },
  plusT: {
    color: "#fff",
    fontWeight: "900",
    fontSize: 14,
    lineHeight: 16,
  },
  sideBtn: {
    alignItems: "center",
  },
  sideLabel: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
    marginTop: 2,
    textShadowColor: "rgba(0,0,0,0.8)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  discWrap: {
    marginTop: 6,
  },
  disc: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 8,
    borderColor: "#1a1a1a",
  },
  discSpin: {
    // rotation handled visually; real spin needs Animated — static ok for v1
  },
  bottomLeft: {
    position: "absolute",
    left: 12,
    right: 80,
    bottom: 24,
    zIndex: 10,
  },
  liveBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#ef4444",
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginBottom: 8,
  },
  liveT: {
    color: "#fff",
    fontWeight: "900",
    fontSize: 11,
  },
  username: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 16,
    marginBottom: 4,
    textShadowColor: "rgba(0,0,0,0.7)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  desc: {
    color: "#fff",
    fontSize: 14,
    marginBottom: 4,
    textShadowColor: "rgba(0,0,0,0.7)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  tags: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 13,
    marginBottom: 8,
  },
  musicRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  musicIcon: {
    fontSize: 12,
  },
  music: {
    color: "#fff",
    fontSize: 12,
    flex: 1,
  },
});
