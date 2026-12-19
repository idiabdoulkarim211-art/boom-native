import React, { useState } from "react";
import {
  View, Text, Image, FlatList, TouchableOpacity, StyleSheet,
  Dimensions, StatusBar, Modal, TextInput, KeyboardAvoidingView, Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { colors } from "../theme/colors";
import { stories, posts as initialPosts, commentsData } from "../data/mock";

const { width } = Dimensions.get("window");

export default function FeedScreen() {
  const [posts, setPosts] = useState(initialPosts);
  const [commentPost, setCommentPost] = useState(null);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState(commentsData);
  const [story, setStory] = useState(null);

  const toggleLike = (id) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
          : p
      )
    );
  };

  const toggleSave = (id) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, saved: !p.saved } : p))
    );
  };

  const sendComment = () => {
    if (!commentText.trim() || !commentPost) return;
    const c = {
      id: Date.now(),
      user: "boom",
      avatar: "https://i.pravatar.cc/150?img=12",
      text: commentText.trim(),
    };
    setComments((prev) => ({
      ...prev,
      [commentPost]: [...(prev[commentPost] || []), c],
    }));
    setCommentText("");
  };

  const renderStory = ({ item }) => (
    <TouchableOpacity style={styles.storyItem} onPress={() => setStory(item)}>
      <View style={[styles.storyRing, item.hasNew && styles.storyRingNew]}>
        <Image source={{ uri: item.avatar }} style={styles.storyAvatar} />
        {item.isOwn && (
          <View style={styles.storyAdd}>
            <Ionicons name="add" size={14} color="#fff" />
          </View>
        )}
      </View>
      <Text style={styles.storyName} numberOfLines={1}>
        {item.isOwn ? "Votre story" : item.username}
      </Text>
    </TouchableOpacity>
  );

  const renderPost = ({ item }) => (
    <View style={styles.post}>
      <View style={styles.postHeader}>
        <Image source={{ uri: item.avatar }} style={styles.postAvatar} />
        <Text style={styles.postUser}>{item.username}</Text>
        <TouchableOpacity>
          <Ionicons name="ellipsis-horizontal" size={20} color={colors.text} />
        </TouchableOpacity>
      </View>
      <TouchableOpacity activeOpacity={0.95} onPress={() => toggleLike(item.id)}>
        <Image source={{ uri: item.image }} style={styles.postImage} />
      </TouchableOpacity>
      <View style={styles.postActions}>
        <TouchableOpacity onPress={() => toggleLike(item.id)}>
          <Ionicons name={item.liked ? "heart" : "heart-outline"} size={28} color={item.liked ? colors.danger : colors.text} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setCommentPost(item.id)}>
          <Ionicons name="chatbubble-outline" size={26} color={colors.text} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push("/messages")}>
          <Ionicons name="paper-plane-outline" size={26} color={colors.text} />
        </TouchableOpacity>
        <TouchableOpacity style={{ marginLeft: "auto" }} onPress={() => toggleSave(item.id)}>
          <Ionicons name={item.saved ? "bookmark" : "bookmark-outline"} size={26} color={colors.text} />
        </TouchableOpacity>
      </View>
      <Text style={styles.likes}>{item.likes.toLocaleString()} J'aime</Text>
      <Text style={styles.caption}>
        <Text style={styles.postUser}>{item.username} </Text>
        {item.caption}
      </Text>
      <TouchableOpacity onPress={() => setCommentPost(item.id)}>
        <Text style={styles.viewComments}>Voir les commentaires</Text>
      </TouchableOpacity>
      <Text style={styles.time}>{item.time}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <Text style={styles.logo}>BOOM</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity onPress={() => router.push("/notifications")}>
            <Ionicons name="heart-outline" size={26} color={colors.text} style={{ marginRight: 16 }} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push("/messages")}>
            <Ionicons name="paper-plane-outline" size={26} color={colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={renderPost}
        ListHeaderComponent={
          <FlatList
            horizontal
            data={stories}
            keyExtractor={(item) => item.id}
            renderItem={renderStory}
            showsHorizontalScrollIndicator={false}
            style={styles.stories}
            contentContainerStyle={{ paddingHorizontal: 10 }}
          />
        }
        showsVerticalScrollIndicator={false}
      />

      {/* Comments modal */}
      <Modal visible={!!commentPost} animationType="slide" transparent>
        <KeyboardAvoidingView style={styles.modalWrap} behavior={Platform.OS === "ios" ? "padding" : undefined}>
          <View style={styles.modal}>
            <View style={styles.modalHead}>
              <Text style={styles.modalTitle}>Commentaires</Text>
              <TouchableOpacity onPress={() => setCommentPost(null)}>
                <Ionicons name="close" size={24} color={colors.text} />
              </TouchableOpacity>
            </View>
            <FlatList
              data={comments[commentPost] || []}
              keyExtractor={(i) => String(i.id)}
              contentContainerStyle={{ padding: 14 }}
              renderItem={({ item }) => (
                <View style={styles.commentRow}>
                  <Image source={{ uri: item.avatar }} style={styles.commentAv} />
                  <Text style={{ color: colors.text, flex: 1 }}>
                    <Text style={{ fontWeight: "700" }}>{item.user} </Text>
                    {item.text}
                  </Text>
                </View>
              )}
              ListEmptyComponent={<Text style={{ color: colors.muted, textAlign: "center", marginTop: 20 }}>Aucun commentaire</Text>}
            />
            <View style={styles.commentInputRow}>
              <TextInput
                style={styles.commentInput}
                placeholder="Ajouter un commentaire..."
                placeholderTextColor={colors.muted}
                value={commentText}
                onChangeText={setCommentText}
                onSubmitEditing={sendComment}
              />
              <TouchableOpacity onPress={sendComment}>
                <Text style={{ color: colors.primary, fontWeight: "700" }}>Publier</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>

      {/* Story viewer */}
      <Modal visible={!!story} animationType="fade">
        <View style={styles.storyViewer}>
          <Image source={{ uri: story?.image || story?.avatar }} style={styles.storyFull} />
          <View style={styles.storyTop}>
            <Image source={{ uri: story?.avatar }} style={styles.storyTopAv} />
            <Text style={styles.storyTopName}>{story?.username}</Text>
            <TouchableOpacity onPress={() => setStory(null)}>
              <Ionicons name="close" size={28} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    paddingHorizontal: 14, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: colors.border, paddingTop: 48,
  },
  logo: { fontSize: 28, fontWeight: "800", color: colors.primary, letterSpacing: -1 },
  headerIcons: { flexDirection: "row", alignItems: "center" },
  stories: { borderBottomWidth: 1, borderBottomColor: colors.border, paddingVertical: 12 },
  storyItem: { alignItems: "center", marginRight: 14, width: 72 },
  storyRing: { padding: 2, borderRadius: 40, borderWidth: 2, borderColor: "#333" },
  storyRingNew: { borderColor: colors.primary },
  storyAvatar: { width: 60, height: 60, borderRadius: 30 },
  storyAdd: {
    position: "absolute", bottom: 0, right: 0, backgroundColor: colors.primary,
    borderRadius: 10, width: 20, height: 20, alignItems: "center", justifyContent: "center",
    borderWidth: 2, borderColor: colors.bg,
  },
  storyName: { color: colors.text, fontSize: 11, marginTop: 4, maxWidth: 72 },
  post: { marginBottom: 12 },
  postHeader: { flexDirection: "row", alignItems: "center", padding: 10, gap: 10 },
  postAvatar: { width: 32, height: 32, borderRadius: 16 },
  postUser: { color: colors.text, fontWeight: "700", flex: 1, fontSize: 14 },
  postImage: { width: width, height: width, backgroundColor: "#111" },
  postActions: { flexDirection: "row", alignItems: "center", gap: 14, paddingHorizontal: 12, paddingTop: 10 },
  likes: { color: colors.text, fontWeight: "700", paddingHorizontal: 12, marginTop: 6, fontSize: 14 },
  caption: { color: colors.text, paddingHorizontal: 12, marginTop: 4, fontSize: 14 },
  viewComments: { color: colors.muted, paddingHorizontal: 12, marginTop: 4, fontSize: 13 },
  time: { color: colors.muted, paddingHorizontal: 12, marginTop: 4, fontSize: 11, textTransform: "uppercase" },
  modalWrap: { flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(0,0,0,0.5)" },
  modal: { backgroundColor: colors.card, borderTopLeftRadius: 16, borderTopRightRadius: 16, maxHeight: "70%", minHeight: "50%" },
  modalHead: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 14, borderBottomWidth: 1, borderBottomColor: colors.border },
  modalTitle: { color: colors.text, fontWeight: "700", fontSize: 16 },
  commentRow: { flexDirection: "row", gap: 10, marginBottom: 14, alignItems: "flex-start" },
  commentAv: { width: 32, height: 32, borderRadius: 16 },
  commentInputRow: { flexDirection: "row", alignItems: "center", padding: 12, borderTopWidth: 1, borderTopColor: colors.border, gap: 10 },
  commentInput: { flex: 1, backgroundColor: "#1a1a1a", borderRadius: 20, paddingHorizontal: 14, paddingVertical: 10, color: colors.text },
  storyViewer: { flex: 1, backgroundColor: "#000" },
  storyFull: { width: "100%", height: "100%", resizeMode: "cover" },
  storyTop: { position: "absolute", top: 48, left: 12, right: 12, flexDirection: "row", alignItems: "center", gap: 10 },
  storyTopAv: { width: 32, height: 32, borderRadius: 16, borderWidth: 1.5, borderColor: "#fff" },
  storyTopName: { color: "#fff", fontWeight: "700", flex: 1 },
});
