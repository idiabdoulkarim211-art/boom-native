import React, { useState } from "react";
import {
  View, Text, Image, TextInput, TouchableOpacity, StyleSheet, Alert,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../theme/colors";

export default function CreateScreen({ onClose }) {
  const [image, setImage] = useState(null);
  const [caption, setCaption] = useState("");

  const pick = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.9,
    });
    if (!res.canceled) setImage(res.assets[0].uri);
  };

  const publish = () => {
    if (!image) {
      Alert.alert("BOOM", "Ajoute une photo");
      return;
    }
    Alert.alert("BOOM", "Publication partagée 🎉");
    setImage(null);
    setCaption("");
    onClose?.();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onClose}>
          <Ionicons name="close" size={28} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.title}>Nouvelle publication</Text>
        <TouchableOpacity onPress={publish}>
          <Text style={styles.share}>Partager</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.preview} onPress={pick}>
        {image ? (
          <Image source={{ uri: image }} style={styles.img} />
        ) : (
          <View style={styles.placeholder}>
            <Ionicons name="image-outline" size={48} color={colors.muted} />
            <Text style={{ color: colors.muted, marginTop: 8 }}>Appuie pour choisir une photo</Text>
          </View>
        )}
      </TouchableOpacity>
      <TextInput
        style={styles.caption}
        placeholder="Écris une légende..."
        placeholderTextColor={colors.muted}
        value={caption}
        onChangeText={setCaption}
        multiline
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, paddingTop: 48 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 14, marginBottom: 12 },
  title: { color: colors.text, fontWeight: "700", fontSize: 16 },
  share: { color: colors.primary, fontWeight: "700", fontSize: 16 },
  preview: { height: 320, backgroundColor: "#111", marginHorizontal: 14, borderRadius: 12, overflow: "hidden" },
  img: { width: "100%", height: "100%" },
  placeholder: { flex: 1, alignItems: "center", justifyContent: "center" },
  caption: { color: colors.text, margin: 14, minHeight: 80, textAlignVertical: "top", fontSize: 15 },
});
