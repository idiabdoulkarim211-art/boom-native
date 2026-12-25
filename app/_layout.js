import { useEffect } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { initAds } from "../src/services/admob";

export default function RootLayout() {
  useEffect(() => {
    // Ne jamais faire planter l'app si AdMob echoue
    initAds().catch(() => {});
  }, []);

  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: "#0a0a0a" },
          animation: "fade",
        }}
      />
    </>
  );
}
