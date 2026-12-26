import React, { useEffect, useRef, useState } from "react";
import {
  View, Text, TouchableOpacity, StyleSheet, TextInput, Image, Alert,
  ActivityIndicator, ScrollView, Dimensions,
} from "react-native";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { uploadMedia, createPost } from "../../src/services/posts";

const { width: W } = Dimensions.get("window");

export default function CameraReal() {
  const [CameraView, setCameraView] = useState(null);
  const [useCamera, setUseCamera] = useState(true);
  const [permission, setPermission] = useState(null);
  const [facing, setFacing] = useState("back");
  const [mode, setMode] = useState("video"); // video | photo
  const [recording, setRecording] = useState(false);
  const [media, setMedia] = useState([]); // {uri, type}
  const [caption, setCaption] = useState("");
  const [busy, setBusy] = useState(false);
  const camRef = useRef(null);

  useEffect(() => {
    (async () => {
      try {
        const cam = require("expo-camera");
        setCameraView(() => cam.CameraView);
        const { status } = await cam.Camera.requestCameraPermissionsAsync();
        const mic = await cam.Camera.requestMicrophonePermissionsAsync();
        setPermission(status === "granted" && mic.status === "granted");
      } catch (_) {
        setPermission(false);
        setUseCamera(false);
      }
    })();
  }, []);

  const pickGallery = async () => {
    try {
      const ImagePicker = require("expo-image-picker");
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("BOOM", "Autorise l'acces a la galerie");
        return;
      }
      const res = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.All,
        allowsMultipleSelection: true,
        quality: 0.85,
        videoMaxDuration: 60,
      });
      if (res.canceled) return;
      const items = (res.assets || []).map((a) => ({
        uri: a.uri,
        type: a.type === "video" ? "video" : "image",
      }));
      setMedia((m) => [...m, ...items].slice(0, 10));
    } catch (e) {
      Alert.alert("BOOM", "Galerie indisponible sur cet APK");
    }
  };

  const takePhoto = async () => {
    try {
      if (!camRef.current) return;
      const photo = await camRef.current.takePictureAsync({ quality: 0.85 });
      if (photo?.uri) setMedia((m) => [...m, { uri: photo.uri, type: "image" }]);
    } catch (e) {
      Alert.alert("BOOM", "Photo impossible");
    }
  };

  const toggleRecord = async () => {
    try {
      if (!camRef.current) return;
      if (recording) {
        setRecording(false);
        const video = await camRef.current.stopRecording();
        if (video?.uri) setMedia((m) => [...m, { uri: video.uri, type: "video" }]);
      } else {
        setRecording(true);
        camRef.current.recordAsync({ maxDuration: 60 }).then((video) => {
          setRecording(false);
          if (video?.uri) setMedia((m) => [...m, { uri: video.uri, type: "video" }]);
        }).catch(() => setRecording(false));
      }
    } catch (_) {
      setRecording(false);
      Alert.alert("BOOM", "Enregistrement impossible");
    }
  };

  const publish = async () => {
    if (!media.length) {
      Alert.alert("BOOM", "Ajoute une photo ou video");
      return;
    }
    setBusy(true);
    try {
      let user = null;
      try {
        const raw = await AsyncStorage.getItem("boom-user");
        user = raw ? JSON.parse(raw) : null;
      } catch (_) {}
      if (!user?.id) {
        // local-only publish flag
        await AsyncStorage.setItem("boom-last-post", JSON.stringify({ media, caption, at: Date.now() }));
        Alert.alert("BOOM", "Poste enregistre localement (connecte-toi Supabase pour le cloud)");
        router.replace("/(tabs)");
        return;
      }
      const first = media[0];
      let url = first.uri;
      try {
        url = await uploadMedia(first.uri, user.id, first.type);
      } catch (e) {
        // if storage bucket missing, still keep local
        await AsyncStorage.setItem("boom-last-post", JSON.stringify({ media, caption, at: Date.now() }));
        Alert.alert("BOOM", "Upload Storage echoue — cree le bucket public \"media\" dans Supabase. Post local OK.");
        router.replace("/(tabs)");
        return;
      }
      await createPost({
        userId: user.id,
        mediaUrl: url,
        mediaType: first.type,
        caption,
      });
      Alert.alert("BOOM", "Publie !");
      router.replace("/(tabs)");
    } catch (e) {
      Alert.alert("BOOM", e?.message || "Publication impossible");
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={styles.root}>
      <View style={styles.top}>
        <TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>✕</Text></TouchableOpacity>
        <Text style={styles.logo}>⚡ BOOM Camera</Text>
        <TouchableOpacity onPress={() => setFacing((f) => (f === "back" ? "front" : "back"))}>
          <Text style={{ color: "#fff", fontSize: 18 }}>🔄</Text>
        </TouchableOpacity>
      </View>

      {useCamera && permission && CameraView ? (
        <CameraView
          ref={camRef}
          style={styles.camera}
          facing={facing}
          mode={mode === "video" ? "video" : "picture"}
        />
      ) : (
        <View style={[styles.camera, { alignItems: "center", justifyContent: "center" }]}>
          <Text style={{ color: "#a3a3a3", textAlign: "center", padding: 20 }}>
            Camera native sur APK. Utilise Galerie en attendant.
          </Text>
        </View>
      )}

      <View style={styles.modes}>
        <TouchableOpacity onPress={() => setMode("photo")}><Text style={[styles.mode, mode === "photo" && styles.modeOn]}>Photo</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => setMode("video")}><Text style={[styles.mode, mode === "video" && styles.modeOn]}>Video</Text></TouchableOpacity>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity style={styles.side} onPress={pickGallery}><Text style={{ fontSize: 22 }}>🖼️</Text></TouchableOpacity>
        <TouchableOpacity
          style={[styles.shutter, recording && styles.rec]}
          onPress={mode === "photo" ? takePhoto : toggleRecord}
        />
        <TouchableOpacity style={styles.side} onPress={() => setMedia([])}><Text style={{ color: "#fff" }}>Clear</Text></TouchableOpacity>
      </View>

      {media.length > 0 && (
        <ScrollView horizontal style={styles.previewRow}>
          {media.map((m, i) => (
            <Image key={i} source={{ uri: m.uri }} style={styles.thumb} />
          ))}
        </ScrollView>
      )}

      <TextInput
        style={styles.caption}
        placeholder="Legende..."
        placeholderTextColor="#666"
        value={caption}
        onChangeText={setCaption}
      />

      <TouchableOpacity style={styles.publish} onPress={publish} disabled={busy}>
        {busy ? <ActivityIndicator color="#fff" /> : <Text style={styles.publishT}>Publier ({media.length})</Text>}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#000" },
  top: { position: "absolute", top: 48, left: 0, right: 0, zIndex: 10, flexDirection: "row", justifyContent: "space-between", paddingHorizontal: 16, alignItems: "center" },
  back: { color: "#fff", fontSize: 22 },
  logo: { color: "#ff6a00", fontWeight: "900" },
  camera: { flex: 1, marginTop: 80, marginBottom: 200, backgroundColor: "#111" },
  modes: { position: "absolute", bottom: 200, alignSelf: "center", flexDirection: "row", gap: 20 },
  mode: { color: "#888", fontWeight: "700" },
  modeOn: { color: "#ff6a00" },
  controls: { position: "absolute", bottom: 130, left: 0, right: 0, flexDirection: "row", justifyContent: "space-around", alignItems: "center" },
  side: { width: 50, alignItems: "center" },
  shutter: { width: 72, height: 72, borderRadius: 36, borderWidth: 4, borderColor: "#fff", backgroundColor: "#ff6a00" },
  rec: { backgroundColor: "#ef4444" },
  previewRow: { position: "absolute", bottom: 90, left: 0, right: 0, maxHeight: 56, paddingHorizontal: 8 },
  thumb: { width: 48, height: 48, borderRadius: 6, marginRight: 6 },
  caption: { position: "absolute", bottom: 52, left: 12, right: 12, backgroundColor: "#141414", borderRadius: 10, padding: 10, color: "#fff" },
  publish: { position: "absolute", bottom: 8, left: 12, right: 12, backgroundColor: "#ff6a00", borderRadius: 12, padding: 12, alignItems: "center" },
  publishT: { color: "#fff", fontWeight: "800" },
});
