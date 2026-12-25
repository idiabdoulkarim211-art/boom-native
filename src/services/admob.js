/**
 * BOOM AdMob — IDs fournis
 */
export const ADMOB = {
  appId: "ca-app-pub-7069167519132276~4228360207",
  banner: "ca-app-pub-7069167519132276/5322197194",
  rewarded: "ca-app-pub-7069167519132276/1885636548",
  testBanner: "ca-app-pub-3940256099942544/6300978111",
  testRewarded: "ca-app-pub-3940256099942544/5224354917",
};

let mobileAds = null;
let BannerAd = null;
let BannerAdSize = null;
let RewardedAd = null;
let RewardedAdEventType = null;
let adsReady = false;

export function loadAdMobModules() {
  try {
    const ads = require("react-native-google-mobile-ads");
    mobileAds = ads.default;
    BannerAd = ads.BannerAd;
    BannerAdSize = ads.BannerAdSize;
    RewardedAd = ads.RewardedAd;
    RewardedAdEventType = ads.RewardedAdEventType;
    return true;
  } catch (_) {
    return false;
  }
}

export async function initAds() {
  try {
    if (!loadAdMobModules()) return false;
    await mobileAds().initialize();
    adsReady = true;
    return true;
  } catch (_) {
    adsReady = false;
    return false;
  }
}

export function isAdsReady() {
  return adsReady;
}

export function getBannerComponents() {
  return { BannerAd, BannerAdSize, unitId: ADMOB.banner };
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
      const unsubLoaded = rewarded.addAdEventListener(
        RewardedAdEventType.LOADED,
        () => {
          try {
            rewarded.show();
          } catch (_) {
            resolve(false);
          }
        }
      );
      const unsubEarned = rewarded.addAdEventListener(
        RewardedAdEventType.EARNED_REWARD,
        () => {
          resolve(true);
        }
      );
      rewarded.load();
      setTimeout(() => {
        try {
          unsubLoaded();
          unsubEarned();
        } catch (_) {}
        resolve(false);
      }, 15000);
    } catch (_) {
      resolve(false);
    }
  });
}
