# BOOM v2 — organise anti-crash

## Principes anti-plantages
- Login + inscription sur le MEME ecran (pas de navigation register)
- Erreurs en texte rouge (pas de popup qui bloque)
- Donnees locales de secours si Supabase tombe
- try/catch partout sur AsyncStorage et navigation
- ~200 indicatifs pays + recherche

## Fichiers critiques
```
app/index.js              Auth stable
app/(tabs)/index.js       Feed
app/(tabs)/sports.js      Scores football
app/(tabs)/profile.js     Profil + logout
src/data/countries.js     Tous les codes pays
src/lib/supabase.js       Serveur
src/services/*            API
supabase/schema.sql       BDD complete
```

## Supabase
1. SQL Editor → coller schema.sql → Run
2. Auth marche avec profiles auto (trigger)

## Build
GitHub Actions → artifact boom-apk
