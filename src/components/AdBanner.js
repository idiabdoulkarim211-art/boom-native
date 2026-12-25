import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { loadAdMobModules, ADMOB } from "../services/admob";

/**
 * Banniere AdMob anti-crash :
 * - si le SDK n'est pas la → rien (pas de plantage)
 * - si chargement echoue → placeholder discret
 */
export default function AdBanner() {
  const [Comp, setComp] = useState(null);
  const [size, setSize] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    try {
      const ok = loadAdMobModules();
      if (!ok) {
        setFailed(true);
        return;
      }
      const ads = require("react-native-google-mobile-ads");
      setComp(() => ads.BannerAd);
      setSize(ads.BannerAdSize?.ANCHORED_ADAPTIVE_BANNER || ads.BannerAdSize?.BANNER);
    } catch (_) {
      setFailed(true);
    }
  }, []);

  if (failed || !Comp || !size) {
    return (
      <View style={styles.fallback}>
        <Text style={styles.fallbackT}>Publicite</Text>
      </View>
    );
  }

  try {
    return (
      <View style={styles.wrap}>
        <Comp
          unitId={ADMOB.banner}
          size={size}
          requestOptions={{ requestNonPersonalizedAdsOnly: true }}
          onAdFailedToLoad={() => setFailed(true)}
        />
      </View>
    );
  } catch (_) {
    return (
      <View style={styles.fallback}>
        <Text style={styles.fallbackT}>Publicite</Text>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: "center",
    backgroundColor: "#0a0a0a",
    paddingVertical: 6,
    borderTopWidth: 1,
    borderTopColor: "#2a2a2a",
  },
  fallback: {
    alignItems: "center",
    paddingVertical: 10,
    backgroundColor: "#141414",
  },
  fallbackT: { color: "#666", fontSize: 11 },
});
