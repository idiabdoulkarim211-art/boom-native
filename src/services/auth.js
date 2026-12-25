import AsyncStorage from "@react-native-async-storage/async-storage";
import { supabase } from "../lib/supabase";

export async function signUpEmail({ email, password, fullName, username }) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName, username } },
  });
  if (error) throw error;
  if (data?.user) {
    try {
      await supabase.from("profiles").upsert({
        id: data.user.id,
        username: username || email.split("@")[0],
        full_name: fullName || "",
        avatar_url: `https://i.pravatar.cc/150?u=${data.user.id}`,
      });
    } catch (_) {}
  }
  await AsyncStorage.setItem("boom-logged", "true");
  if (data?.user) await AsyncStorage.setItem("boom-user", JSON.stringify({
    id: data.user.id,
    email,
    fullName,
    username,
  }));
  return data;
}

export async function signInEmail({ email, password }) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  await AsyncStorage.setItem("boom-logged", "true");
  const u = data.user;
  let profile = null;
  try {
    const { data: p } = await supabase.from("profiles").select("*").eq("id", u.id).single();
    profile = p;
  } catch (_) {}
  await AsyncStorage.setItem("boom-user", JSON.stringify({
    id: u.id,
    email: u.email,
    fullName: profile?.full_name || u.user_metadata?.full_name || "",
    username: profile?.username || u.user_metadata?.username || u.email?.split("@")[0],
  }));
  return data;
}

/** Phone as synthetic email for projects without SMS provider */
export async function signUpPhone({ fullPhone, password, fullName, username }) {
  const email = fullPhone.replace(/\+/g, "") + "@boom.app";
  return signUpEmail({ email, password, fullName, username: username || fullPhone.replace(/\+/g, "") });
}

export async function signInPhone({ fullPhone, password }) {
  const email = fullPhone.replace(/\+/g, "") + "@boom.app";
  return signInEmail({ email, password });
}

export async function signOut() {
  try { await supabase.auth.signOut(); } catch (_) {}
  try {
    await AsyncStorage.multiRemove(["boom-logged", "boom-user"]);
  } catch (_) {}
}

export async function getSession() {
  try {
    const { data } = await supabase.auth.getSession();
    return data?.session || null;
  } catch (_) {
    return null;
  }
}

export async function toggleLike(postId, userId) {
  if (!userId || !postId) return null;
  const { data: existing } = await supabase
    .from("likes")
    .select("id")
    .eq("post_id", postId)
    .eq("user_id", userId)
    .maybeSingle();
  if (existing) {
    await supabase.from("likes").delete().eq("id", existing.id);
    return false;
  }
  await supabase.from("likes").insert({ post_id: postId, user_id: userId });
  return true;
}

export async function toggleFollow(followerId, followingId) {
  if (!followerId || !followingId || followerId === followingId) return null;
  const { data: existing } = await supabase
    .from("follows")
    .select("id")
    .eq("follower_id", followerId)
    .eq("following_id", followingId)
    .maybeSingle();
  if (existing) {
    await supabase.from("follows").delete().eq("id", existing.id);
    return false;
  }
  await supabase.from("follows").insert({ follower_id: followerId, following_id: followingId });
  return true;
}
