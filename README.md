# BOOM — Application sociale native (Expo / React Native)

Style **noir & orange**. 65+ ecrans UI. AdMob IDs configures.

## AdMob
- App: ca-app-pub-7069167519132276~4228360207
- Banner: ca-app-pub-7069167519132276/5322197194
- Rewarded: ca-app-pub-7069167519132276/1885636548

## Build APK + AAB
GitHub Actions workflow `.github/workflows/build.yml`
- artifact `boom-apk` (test telephone)
- artifact `boom-aab` (Play Store)

Pour un **AAB signe Play Store** : ajoute ton keystore dans le CI (secrets) — le bundleRelease actuel utilise la config debug/release Gradle par defaut apres prebuild.

## Backend
`src/lib/supabase.js` + `supabase/schema.sql`

## Ce qui est UI vs production
| Fonction | Etat |
|----------|------|
| Navigation 65+ ecrans | OK |
| Auth locale + structure Supabase | OK / a activer SMS OTP |
| Feed TikTok swipe | OK (images → brancher expo-av videos) |
| AdMob banner/rewarded | Codes reels, SDK natif APK |
| Live / appels WebRTC | UI — besoin stream serveur |
| Chat temps reel | UI — brancher Supabase Realtime |
| Push FCM | a brancher compte Firebase |
| IA complete | UI + hooks API |
| Scores monde live | Demo data — API sport payante |

## Structure principale
app/(tabs) feed create explore sports profile ai chat
app/live stories match settings notifications
app/create-tools create-tools social profile-edit creator
app/calls chat-tools ai-tools search sport-extra system legal admin
