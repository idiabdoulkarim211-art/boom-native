/**
 * BOOM Ads — posts sponsorises dans le feed
 * Remplace plus tard par un vrai reseau (AdMob, Meta Audience, etc.)
 */

export const ADS = [
  {
    id: "ad1",
    type: "ad",
    sponsor: "BOOM Premium",
    avatar: "https://i.pravatar.cc/150?img=68",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800",
    caption: "Passe a BOOM Premium — zero pub, badges exclusifs 🔥",
    cta: "En savoir plus",
    link: "https://boom.app/premium",
  },
  {
    id: "ad2",
    type: "ad",
    sponsor: "Orange CI",
    avatar: "https://i.pravatar.cc/150?img=12",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800",
    caption: "Forfaits data illimites — offre speciale ce mois-ci",
    cta: "Voir l'offre",
    link: "#",
  },
  {
    id: "ad3",
    type: "ad",
    sponsor: "Spotify",
    avatar: "https://i.pravatar.cc/150?img=33",
    image: "https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=800",
    caption: "Ta playlist d'Abidjan — ecoute maintenant 🎵",
    cta: "Ecouter",
    link: "#",
  },
];

/** Insere une pub tous les N posts */
export function injectAds(posts, every = 2) {
  if (!posts || !posts.length) return ADS.slice(0, 1);
  const out = [];
  let adIndex = 0;
  posts.forEach((p, i) => {
    out.push({ ...p, type: p.type || "post" });
    if ((i + 1) % every === 0 && adIndex < ADS.length) {
      out.push({ ...ADS[adIndex] });
      adIndex += 1;
    }
  });
  return out;
}
