export const DEMO_MATCHES = {
  yesterday: [
    { id: "y1", league: "Ligue 1", country: "France", home: "PSG", away: "Marseille", hs: 3, as: 1, status: "FT", time: "FT" },
    { id: "y2", league: "Premier League", country: "Angleterre", home: "Arsenal", away: "Chelsea", hs: 2, as: 2, status: "FT", time: "FT" },
    { id: "y3", league: "Serie A", country: "Italie", home: "Inter", away: "Milan", hs: 1, as: 0, status: "FT", time: "FT" },
  ],
  today: [
    { id: "t1", league: "CAN Qualif.", country: "Afrique", home: "Niger", away: "Mali", hs: 2, as: 1, status: "LIVE", time: "78'", flagH: "🇳🇪", flagA: "🇲🇱" },
    { id: "t2", league: "Ligue 1", country: "France", home: "Lyon", away: "Monaco", hs: 1, as: 0, status: "LIVE", time: "54'" },
    { id: "t3", league: "La Liga", country: "Espagne", home: "Real Madrid", away: "Barcelona", hs: null, as: null, status: "SCHEDULED", time: "21:00" },
    { id: "t4", league: "Premier League", country: "Angleterre", home: "Liverpool", away: "Man City", hs: null, as: null, status: "SCHEDULED", time: "18:30" },
  ],
  tomorrow: [
    { id: "m1", league: "Bundesliga", country: "Allemagne", home: "Bayern", away: "Dortmund", hs: null, as: null, status: "SCHEDULED", time: "18:30" },
    { id: "m2", league: "Serie A", country: "Italie", home: "Juventus", away: "Napoli", hs: null, as: null, status: "SCHEDULED", time: "20:45" },
    { id: "m3", league: "CAN", country: "Afrique", home: "Senegal", away: "Guinee", hs: null, as: null, status: "SCHEDULED", time: "20:00" },
  ],
};

export const MATCH_DETAIL = {
  id: "t1",
  league: "Football · Afrique · CAN Qualif.",
  home: "Niger",
  away: "Mali",
  flagH: "🇳🇪",
  flagA: "🇲🇱",
  hs: 2,
  as: 1,
  minute: "78'",
  status: "LIVE",
  date: "Aujourd'hui",
  events: [
    { min: "23'", type: "goal", text: "Morlaye Sylla (NIG)" },
    { min: "56'", type: "goal", text: "Y. Kone (MAL)" },
    { min: "67'", type: "goal", text: "Mamadou Kane (NIG)" },
  ],
  stats: {
    match: [
      { label: "Buts attendus xG", l: 1.8, r: 1.2 },
      { label: "Possession", l: 54, r: 46 },
      { label: "Total de tirs", l: 12, r: 8 },
      { label: "Tirs cadres", l: 5, r: 3 },
      { label: "Grosses occasions", l: 4, r: 2 },
      { label: "Corners", l: 6, r: 4 },
      { label: "Passes decisives", l: 2, r: 1 },
      { label: "Cartons jaunes", l: 2, r: 3 },
      { label: "Cartons rouges", l: 0, r: 0 },
      { label: "Tirs non cadres", l: 5, r: 3 },
      { label: "Tirs contres", l: 2, r: 2 },
      { label: "Hors-jeu", l: 3, r: 1 },
      { label: "Coups francs", l: 11, r: 14 },
      { label: "Centres", l: 18, r: 12 },
      { label: "Fautes", l: 11, r: 14 },
      { label: "Tacles", l: 16, r: 19 },
      { label: "Duels gagnes", l: 48, r: 52 },
      { label: "Interceptions", l: 9, r: 11 },
      { label: "Arrets", l: 2, r: 3 },
    ],
  },
  h2h: [
    { date: "12 oct. 2024", home: "Niger", away: "Mali", hs: 1, as: 1 },
    { date: "17 juin 2023", home: "Mali", away: "Niger", hs: 2, as: 0 },
    { date: "24 mars 2023", home: "Niger", away: "Mali", hs: 1, as: 2 },
  ],
};

export const NEWS = [
  { id: "n1", title: "CAN : le Niger renverse le Mali", cat: "Football", time: "il y a 12 min" },
  { id: "n2", title: "Ligue 1 : Mbappe encore decisif", cat: "Football", time: "il y a 1 h" },
  { id: "n3", title: "NBA : les Lakers en forme", cat: "Basket", time: "il y a 3 h" },
];

export async function fetchDay(day) {
  try {
    return DEMO_MATCHES[day] || [];
  } catch (_) {
    return [];
  }
}

export function getMatchDetail(id) {
  return { ...MATCH_DETAIL, id: id || "t1" };
}
