import { supabase } from "../lib/supabase";

const FALLBACK = [
  {
    id: "p1",
    username: "aya_nakamura",
    avatar: "https://i.pravatar.cc/150?img=5",
    image_url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
    caption: "Sunset vibes 🌅 #BOOM",
    likes_count: 12840,
    comments_count: 312,
  },
  {
    id: "p2",
    username: "damso_off",
    avatar: "https://i.pravatar.cc/150?img=33",
    image_url: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800",
    caption: "Nouvelle session 🎙️",
    likes_count: 45200,
    comments_count: 890,
  },
  {
    id: "p3",
    username: "niska",
    avatar: "https://i.pravatar.cc/150?img=15",
    image_url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
    caption: "Abidjan forever 🇨🇮",
    likes_count: 22100,
    comments_count: 440,
  },
];

export async function fetchFeed() {
  try {
    const { data, error } = await supabase
      .from("posts")
      .select("*, profiles(username, avatar_url)")
      .order("created_at", { ascending: false })
      .limit(30);
    if (error || !data || data.length === 0) return FALLBACK;
    return data.map((p) => ({
      id: p.id,
      username: p.profiles?.username || "user",
      avatar: p.profiles?.avatar_url || "https://i.pravatar.cc/150",
      image_url: p.image_url,
      caption: p.caption,
      likes_count: p.likes_count || 0,
      comments_count: p.comments_count || 0,
    }));
  } catch (_) {
    return FALLBACK;
  }
}

export async function toggleLike(postId, userId) {
  if (!userId) return;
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
