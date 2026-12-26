import { supabase } from "../lib/supabase";
import * as FileSystem from "expo-file-system";

export async function uploadMedia(uri, userId, kind = "image") {
  const ext = kind === "video" ? "mp4" : "jpg";
  const path = `${userId}/${Date.now()}.${ext}`;
  const contentType = kind === "video" ? "video/mp4" : "image/jpeg";

  // Read as base64 then upload
  const base64 = await FileSystem.readAsStringAsync(uri, {
    encoding: FileSystem.EncodingType.Base64,
  });
  const byteCharacters = atob(base64);
  const byteNumbers = new Array(byteCharacters.length);
  for (let i = 0; i < byteCharacters.length; i++) byteNumbers[i] = byteCharacters.charCodeAt(i);
  const byteArray = new Uint8Array(byteNumbers);

  const { error } = await supabase.storage.from("media").upload(path, byteArray, {
    contentType,
    upsert: true,
  });
  if (error) throw error;

  const { data } = supabase.storage.from("media").getPublicUrl(path);
  return data.publicUrl;
}

export async function createPost({ userId, mediaUrl, mediaType, caption }) {
  const { data, error } = await supabase.from("posts").insert({
    user_id: userId,
    media_url: mediaUrl || mediaUrl,
    // support both column names
    image_url: mediaUrl,
    media_type: mediaType || "image",
    caption: caption || "",
  }).select().single();
  if (error) {
    // fallback minimal insert
    const { data: d2, error: e2 } = await supabase.from("posts").insert({
      user_id: userId,
      image_url: mediaUrl,
      caption: caption || "",
    }).select().single();
    if (e2) throw e2;
    return d2;
  }
  return data;
}

export async function fetchFeed(limit = 20) {
  try {
    const { data, error } = await supabase
      .from("posts")
      .select("*, profiles(username, avatar_url, full_name)")
      .order("created_at", { ascending: false })
      .limit(limit);
    if (error) throw error;
    return data || [];
  } catch (_) {
    return [];
  }
}
