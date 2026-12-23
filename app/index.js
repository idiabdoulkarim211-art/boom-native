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
    (async () => {
      try {
        const v = await AsyncStorage.getItem("boom-logged");
        if (v === "true") {
          setLogged(true);
          router.replace("/(tabs)");
        }
      } catch (_) {
      } finally {
        setReady(true);
      }
    })();
  }, []);

  if (!ready || logged) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: "#0a0a0a",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ActivityIndicator color="#ff6a00" size="large" />
      </View>
    );
  }

  return (
    <LoginScreen
      onDone={() => {
        setLogged(true);
        router.replace("/(tabs)");
      }}
      onRegister={() => {
        router.push("/register");
      }}
    />
  );
}
