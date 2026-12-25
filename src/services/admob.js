export const ADMOB = {
  appId: "ca-app-pub-7069167519132276~4228360207",
  banner: "ca-app-pub-7069167519132276/5322197194",
  rewarded: "ca-app-pub-7069167519132276/1885636548",
  // Interstitial: use rewarded slot until you create a dedicated interstitial unit in AdMob
  interstitial: "ca-app-pub-7069167519132276/1885636548",
};

let mobileAds = null;
let BannerAd = null;
let BannerAdSize = null;
let RewardedAd = null;
let RewardedAdEventType = null;
let InterstitialAd = null;
let AdEventType = null;

export function loadAdMobModules() {
  try {
    const ads = require("react-native-google-mobile-ads");
    mobileAds = ads.default;
    BannerAd = ads.BannerAd;
    BannerAdSize = ads.BannerAdSize;
    RewardedAd = ads.RewardedAd;
    RewardedAdEventType = ads.RewardedAdEventType;
    InterstitialAd = ads.InterstitialAd;
    AdEventType = ads.AdEventType;
    return true;
  } catch (_) {
    return false;
  }
}

export async function initAds() {
  try {
    if (!loadAdMobModules()) return false;
    await mobileAds().initialize();
    return true;
  } catch (_) {
    return false;
  }
}

export function showRewarded() {
  return new Promise((resolve) => {
    try {
      if (!loadAdMobModules() || !RewardedAd) {
        resolve(false);
        return;
      }
      const rewarded = RewardedAd.createForAdRequest(ADMOB.rewarded, {
        requestNonPersonalizedAdsOnly: true,
      });
      const unsubLoad = rewarded.addAdEventListener(RewardedAdEventType.LOADED, () => {
        try { rewarded.show(); } catch (_) { resolve(false); }
      });
      const unsubEarn = rewarded.addAdEventListener(RewardedAdEventType.EARNED_REWARD, () => resolve(true));
      rewarded.load();
      setTimeout(() => {
        try { unsubLoad(); unsubEarn(); } catch (_) {}
        resolve(false);
      }, 15000);
    } catch (_) {
      resolve(false);
    }
  });
}

export function showInterstitial() {
  return new Promise((resolve) => {
    try {
      if (!loadAdMobModules() || !InterstitialAd) {
        resolve(false);
        return;
      }
      const interstitial = InterstitialAd.createForAdRequest(ADMOB.interstitial, {
        requestNonPersonalizedAdsOnly: true,
      });
      const unsub = interstitial.addAdEventListener(AdEventType.LOADED, () => {
        try { interstitial.show(); resolve(true); } catch (_) { resolve(false); }
      });
      interstitial.addAdEventListener(AdEventType.ERROR, () => resolve(false));
      interstitial.load();
      setTimeout(() => {
        try { unsub(); } catch (_) {}
        resolve(false);
      }, 12000);
    } catch (_) {
      resolve(false);
    }
  });
}

export { BannerAd, BannerAdSize };
