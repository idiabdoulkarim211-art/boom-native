import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { ADMOB, loadAdMobModules } from "../services/admob";

export default function AdBanner() {
  const [Banner, setBanner] = useState(null);
  const [size, setSize] = useState(null);
  const [fail, setFail] = useState(false);

  useEffect(() => {
    try {
      if (!loadAdMobModules()) { setFail(true); return; }
      const ads = require("react-native-google-mobile-ads");
      setBanner(() => ads.BannerAd);
      setSize(ads.BannerAdSize?.ANCHORED_ADAPTIVE_BANNER || ads.BannerAdSize?.BANNER);
    } catch (_) { setFail(true); }
  }, []);

  if (fail || !Banner || !size) {
    return <View style={styles.fb}><Text style={styles.fbt}>Publicite BOOM</Text></View>;
  }
  try {
    return (
      <View style={styles.wrap}>
        <Banner unitId={ADMOB.banner} size={size} requestOptions={{ requestNonPersonalizedAdsOnly: true }} onAdFailedToLoad={() => setFail(true)} />
      </View>
    );
  } catch (_) {
    return <View style={styles.fb}><Text style={styles.fbt}>Publicite BOOM</Text></View>;
  }
}
const styles = StyleSheet.create({
  wrap: { alignItems: "center", paddingVertical: 4, borderTopWidth: 1, borderTopColor: "#2a2a2a" },
  fb: { alignItems: "center", padding: 8, backgroundColor: "#141414" },
  fbt: { color: "#666", fontSize: 11 },
});
