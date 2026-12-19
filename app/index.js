import React, { useEffect, useState } from "react";
import { View, ActivityIndicator } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import LoginScreen from "../src/screens/LoginScreen";
import { colors } from "../src/theme/colors";

export default function Index() {
  const [ready, setReady] = useState(false);
  const [logged, setLogged] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem("boom-logged").then((v) => {
      setLogged(v === "true");
      setReady(true);
      if (v === "true") router.replace("/(tabs)");
    });
  }, []);

  if (!ready) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.bg, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator color={colors.primary} size="large" />
      </View>
    );
  }

  if (logged) return null;

  return (
    <LoginScreen
      onDone={() => {
        setLogged(true);
        router.replace("/(tabs)");
      }}
      onRegister={() => router.push("/register")}
    />
  );
}
