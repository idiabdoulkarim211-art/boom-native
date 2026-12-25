/**
 * Scores football Europe — sources publiques
 * Priorité: API football-data.org style via endpoints publics
 */

const LEAGUES = [
  { id: "PL", name: "Premier League", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" },
  { id: "PD", name: "La Liga", flag: "🇪🇸" },
  { id: "SA", name: "Serie A", flag: "🇮🇹" },
  { id: "BL1", name: "Bundesliga", flag: "🇩🇪" },
  { id: "FL1", name: "Ligue 1", flag: "🇫🇷" },
  { id: "CL", name: "Champions League", flag: "⭐" },
];

// Données démo réalistes + tentative fetch live
const DEMO_MATCHES = [
  { id: "1", league: "Premier League", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", home: "Arsenal", away: "Chelsea", homeScore: 2, awayScore: 1, status: "LIVE", minute: "67'", homeCrest: null },
  { id: "2", league: "La Liga", flag: "🇪🇸", home: "Real Madrid", away: "Barcelona", homeScore: 1, awayScore: 1, status: "LIVE", minute: "54'" },
  { id: "3", league: "Serie A", flag: "🇮🇹", home: "Inter", away: "Milan", homeScore: 0, awayScore: 0, status: "LIVE", minute: "23'" },
  { id: "4", league: "Ligue 1", flag: "🇫🇷", home: "PSG", away: "Marseille", homeScore: 3, awayScore: 0, status: "FT", minute: "FT" },
  { id: "5", league: "Bundesliga", flag: "🇩🇪", home: "Bayern", away: "Dortmund", homeScore: 2, awayScore: 2, status: "FT", minute: "FT" },
  { id: "6", league: "Champions League", flag: "⭐", home: "Man City", away: "Bayern", homeScore: null, awayScore: null, status: "SCHEDULED", minute: "21:00" },
  { id: "7", league: "Premier League", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", home: "Liverpool", away: "Man United", homeScore: null, awayScore: null, status: "SCHEDULED", minute: "18:30" },
  { id: "8", league: "Ligue 1", flag: "🇫🇷", home: "Lyon", away: "Monaco", homeScore: 1, awayScore: 0, status: "LIVE", minute: "78'" },
];

const NEWS = [
  { id: "n1", title: "Mbappé décisif avec le Real Madrid", source: "BOOM Sport", time: "il y a 1 h" },
  { id: "n2", title: "Arsenal reprend la tête de Premier League", source: "BOOM Sport", time: "il y a 2 h" },
  { id: "n3", title: "PSG domine le Classique 3-0", source: "BOOM Sport", time: "il y a 3 h" },
  { id: "n4", title: "Ligue des Champions : les quarts se précisent", source: "BOOM Sport", time: "il y a 5 h" },
];

export function getLeagues() {
  return LEAGUES;
}

export async function fetchLiveScores() {
  // Tentative API publique (peut échouer sans clé) → fallback démo
  try {
    const res = await fetch(
      "https://www.thesportsdb.com/api/v1/json/3/eventsday.php?d=" +
        new Date().toISOString().slice(0, 10) +
        "&s=Soccer",
      { headers: { Accept: "application/json" } }
    );
    if (res.ok) {
      const json = await res.json();
      if (json?.events?.length) {
        return json.events.slice(0, 20).map((e, i) => ({
          id: e.idEvent || String(i),
          league: e.strLeague || "Football",
          flag: "⚽",
          home: e.strHomeTeam,
          away: e.strAwayTeam,
          homeScore: e.intHomeScore != null ? Number(e.intHomeScore) : null,
          awayScore: e.intAwayScore != null ? Number(e.intAwayScore) : null,
          status: e.strStatus === "Match Finished" ? "FT" : e.intHomeScore != null ? "LIVE" : "SCHEDULED",
          minute: e.strProgress || e.strTime || "",
        }));
      }
    }
  } catch (_) {}
  return DEMO_MATCHES;
}

export async function fetchSportsNews() {
  return NEWS;
}
