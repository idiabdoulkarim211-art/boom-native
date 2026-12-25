import { supabase } from "../lib/supabase";
import AsyncStorage from "@react-native-async-storage/async-storage";

export async function signUp({ email, password, username, fullName }) {
  const mail = email.includes("@")
    ? email.trim().toLowerCase()
    : email.replace(/\D/g, "") + "@boom.app";

  const { data, error } = await supabase.auth.signUp({
    email: mail,
    password,
    options: { data: { username, full_name: fullName } },
  });

  // Local fallback always
  const raw = await AsyncStorage.getItem("boom-users");
  const users = raw ? JSON.parse(raw) : [];
  if (!users.some((u) => u.email === mail || u.username === username)) {
    users.push({ email: mail, password, username, fullName });
    await AsyncStorage.setItem("boom-users", JSON.stringify(users));
  }
  await AsyncStorage.setItem("boom-logged", "true");
  await AsyncStorage.setItem(
    "boom-user",
    JSON.stringify({ email: mail, username, fullName })
  );

  return { data, error };
}

export async function signIn({ email, password }) {
  const mail = email.includes("@")
    ? email.trim().toLowerCase()
    : email.replace(/\D/g, "") + "@boom.app";

  const { data, error } = await supabase.auth.signInWithPassword({
    email: mail,
    password,
  });

  if (error) {
    const raw = await AsyncStorage.getItem("boom-users");
    const users = raw ? JSON.parse(raw) : [];
    const u = users.find(
      (x) => (x.email === mail || x.username === email.trim()) && x.password === password
    );
    if (!u) throw error || new Error("Identifiants incorrects");
    await AsyncStorage.setItem("boom-user", JSON.stringify(u));
  }

  await AsyncStorage.setItem("boom-logged", "true");
  return { data };
}

export async function signOut() {
  try {
    await supabase.auth.signOut();
  } catch (_) {}
  await AsyncStorage.removeItem("boom-logged");
}

export async function isLoggedIn() {
  const v = await AsyncStorage.getItem("boom-logged");
  return v === "true";
}
