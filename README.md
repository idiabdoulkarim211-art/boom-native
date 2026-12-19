# BOOM — App native React Native (Expo)

Clone Instagram complet côté structure : auth, feed, stories, reels, messages, notifications, création, profil, paramètres.

## Fonctionnalités

- Connexion / Inscription (Supabase + local)
- Feed + Stories (viewer)
- Like, enregistrer, commentaires
- Reels plein écran
- Explorer (grille + recherche)
- Messages (liste + chat)
- Notifications (+ Suivre)
- Créer une publication (galerie)
- Profil (stats, grille)
- Paramètres (privé, push, conditions, déconnexion)
- Design noir + orange BOOM

## Lancer

```bash
cd BOOM-native
npm install
npx expo start
```

Scan QR avec **Expo Go**.

## APK

```bash
npm install -g eas-cli
eas login
eas build -p android --profile preview
```

## Supabase

Config dans `src/lib/supabase.js` (déjà branché sur ton projet).
