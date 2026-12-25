export const LANGS = [
  { id: "fr", label: "Francais" },
  { id: "ha", label: "Hausa" },
  { id: "en", label: "English" },
  { id: "ar", label: "Arabe" },
  { id: "dje", label: "Zarma" },
  { id: "bm", label: "Bambara" },
  { id: "wo", label: "Wolof" },
  { id: "es", label: "Espanol" },
  { id: "pt", label: "Portugais" },
  { id: "zh", label: "Chinois" },
  { id: "hi", label: "Hindi" },
  { id: "ur", label: "Urdu" },
  { id: "sw", label: "Swahili" },
];

const DICT = {
  fr: { home: "Accueil", sport: "Sport", create: "Creer", profile: "Profil" },
  en: { home: "Home", sport: "Sport", create: "Create", profile: "Profile" },
  ha: { home: "Gida", sport: "Wasa", create: "Kirkira", profile: "Bayanan" },
};

export function t(key, lang = "fr") {
  return (DICT[lang] && DICT[lang][key]) || DICT.fr[key] || key;
}
