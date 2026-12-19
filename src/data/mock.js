export const currentUser = {
  id: "1",
  username: "boom",
  fullName: "Boom",
  avatar: "https://i.pravatar.cc/150?img=12",
  bio: "🔥 Créateur de contenu | Musique & Vibes\n📍 Abidjan\n🎶 #BOOM",
  posts: 0,
  followers: 0,
  following: 0,
};

export const stories = [
  { id: "s1", username: "Votre story", avatar: "https://i.pravatar.cc/150?img=12", isOwn: true, hasNew: false, image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80" },
  { id: "s2", username: "aya_nakamura", avatar: "https://i.pravatar.cc/150?img=5", hasNew: true, image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600&q=80" },
  { id: "s3", username: "damso_off", avatar: "https://i.pravatar.cc/150?img=33", hasNew: true, image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80" },
  { id: "s4", username: "niska", avatar: "https://i.pravatar.cc/150?img=15", hasNew: true, image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600&q=80" },
  { id: "s5", username: "gims", avatar: "https://i.pravatar.cc/150?img=68", hasNew: false, image: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=600&q=80" },
  { id: "s6", username: "burnaboy", avatar: "https://i.pravatar.cc/150?img=60", hasNew: true, image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&q=80" },
];

export const posts = [
  {
    id: "p1",
    username: "aya_nakamura",
    avatar: "https://i.pravatar.cc/150?img=5",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    caption: "Sunset vibes 🌅 #BOOM",
    likes: 12840,
    comments: 312,
    time: "il y a 2 h",
    liked: false,
    saved: false,
  },
  {
    id: "p2",
    username: "damso_off",
    avatar: "https://i.pravatar.cc/150?img=33",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80",
    caption: "Nouvelle session 🎙️",
    likes: 45200,
    comments: 890,
    time: "il y a 5 h",
    liked: true,
    saved: false,
  },
  {
    id: "p3",
    username: "niska",
    avatar: "https://i.pravatar.cc/150?img=15",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
    caption: "Abidjan forever 🇨🇮",
    likes: 22100,
    comments: 440,
    time: "il y a 1 j",
    liked: false,
    saved: true,
  },
  {
    id: "p4",
    username: "gims",
    avatar: "https://i.pravatar.cc/150?img=68",
    image: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800&q=80",
    caption: "Studio mode ON 🔥",
    likes: 89000,
    comments: 1200,
    time: "il y a 2 j",
    liked: false,
    saved: false,
  },
];

export const reels = posts.map((p, i) => ({
  ...p,
  id: "r" + (i + 1),
  views: (p.likes || 1000) * 3,
}));

export const conversations = [
  { id: "c1", username: "aya_nakamura", avatar: "https://i.pravatar.cc/150?img=5", last: "Salut ! Ça va ?", time: "2 min", unread: 2 },
  { id: "c2", username: "damso_off", avatar: "https://i.pravatar.cc/150?img=33", last: "Le prochain feat 🔥", time: "1 h", unread: 0 },
  { id: "c3", username: "niska", avatar: "https://i.pravatar.cc/150?img=15", last: "Abidjan ce weekend ?", time: "3 h", unread: 1 },
  { id: "c4", username: "gims", avatar: "https://i.pravatar.cc/150?img=68", last: "Merci pour le partage", time: "1 j", unread: 0 },
];

export const messages = {
  c1: [
    { id: 1, text: "Salut Boom 👋", me: false },
    { id: 2, text: "Hey Aya ! Ça va ?", me: true },
    { id: 3, text: "Salut ! Ça va ?", me: false },
  ],
  c2: [
    { id: 1, text: "Le prochain feat 🔥", me: false },
    { id: 2, text: "On est partants", me: true },
  ],
  c3: [{ id: 1, text: "Abidjan ce weekend ?", me: false }],
  c4: [{ id: 1, text: "Merci pour le partage", me: false }],
};

export const notifications = [
  { id: "n1", type: "like", user: "aya_nakamura", avatar: "https://i.pravatar.cc/150?img=5", text: "a aimé ta publication", time: "2 min", postThumb: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=100&q=60" },
  { id: "n2", type: "follow", user: "damso_off", avatar: "https://i.pravatar.cc/150?img=33", text: "a commencé à te suivre", time: "15 min" },
  { id: "n3", type: "comment", user: "niska", avatar: "https://i.pravatar.cc/150?img=15", text: "a commenté : Fire 🔥", time: "1 h", postThumb: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=100&q=60" },
  { id: "n4", type: "like", user: "gims", avatar: "https://i.pravatar.cc/150?img=68", text: "et 12 autres ont aimé", time: "3 h", postThumb: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=100&q=60" },
  { id: "n5", type: "follow", user: "burnaboy", avatar: "https://i.pravatar.cc/150?img=60", text: "a commencé à te suivre", time: "5 h" },
];

export const commentsData = {
  p1: [
    { id: 1, user: "damso_off", avatar: "https://i.pravatar.cc/150?img=33", text: "Trop beau 🔥" },
    { id: 2, user: "niska", avatar: "https://i.pravatar.cc/150?img=15", text: "Abidjan vibes" },
  ],
  p2: [{ id: 1, user: "aya_nakamura", avatar: "https://i.pravatar.cc/150?img=5", text: "Hâte d'écouter" }],
};
