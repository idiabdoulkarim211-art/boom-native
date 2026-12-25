import React, { useEffect, useState, useCallback } from "react";
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
  RefreshControl, ActivityIndicator,
} from "react-native";
import { fetchLiveScores, fetchSportsNews, getLeagues } from "../../src/services/sports";

export default function Sports() {
  const [matches, setMatches] = useState([]);
  const [news, setNews] = useState([]);
  const [tab, setTab] = useState("live");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const leagues = getLeagues();

  const load = useCallback(async () => {
    try {
      const [m, n] = await Promise.all([fetchLiveScores(), fetchSportsNews()]);
      setMatches(m || []);
      setNews(n || []);
    } catch (_) {
      setMatches([]);
      setNews([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const onRefresh = () => {
    setRefreshing(true);
    load();
  };

  const live = matches.filter((m) => m.status === "LIVE");
  const finished = matches.filter((m) => m.status === "FT");
  const upcoming = matches.filter((m) => m.status === "SCHEDULED");

  const list =
    tab === "live" ? (live.length ? live : matches) :
    tab === "results" ? finished :
    tab === "news" ? [] :
    upcoming;

  return (
    <View style={styles.root}>
      <Text style={styles.title}>⚽ Sports</Text>
      <Text style={styles.sub}>Football Europe — scores & actualites</Text>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.leagues}>
        {leagues.map((l) => (
          <View key={l.id} style={styles.leagueChip}>
            <Text style={styles.leagueText}>{l.flag} {l.name}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.tabs}>
        {[
          { id: "live", label: "En direct" },
          { id: "results", label: "Resultats" },
          { id: "upcoming", label: "A venir" },
          { id: "news", label: "Actus" },
        ].map((t) => (
          <TouchableOpacity
            key={t.id}
            style={[styles.tab, tab === t.id && styles.tabActive]}
            onPress={() => setTab(t.id)}
          >
            <Text style={[styles.tabT, tab === t.id && styles.tabTActive]}>{t.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {loading ? (
        <ActivityIndicator color="#ff6a00" style={{ marginTop: 40 }} />
      ) : (
        <ScrollView
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#ff6a00" />
          }
        >
          {tab === "news" ? (
            news.map((n) => (
              <View key={n.id} style={styles.newsCard}>
                <Text style={styles.newsTitle}>{n.title}</Text>
                <Text style={styles.newsMeta}>{n.source} · {n.time}</Text>
              </View>
            ))
          ) : list.length === 0 ? (
            <Text style={styles.empty}>Aucun match pour le moment</Text>
          ) : (
            list.map((m) => (
              <View key={m.id} style={styles.match}>
                <View style={styles.matchTop}>
                  <Text style={styles.league}>{m.flag} {m.league}</Text>
                  {m.status === "LIVE" ? (
                    <View style={styles.liveBadge}>
                      <Text style={styles.liveText}>LIVE {m.minute}</Text>
                    </View>
                  ) : (
                    <Text style={styles.minute}>{m.minute || m.status}</Text>
                  )}
                </View>
                <View style={styles.row}>
                  <Text style={styles.team} numberOfLines={1}>{m.home}</Text>
                  <Text style={styles.score}>
                    {m.homeScore != null ? m.homeScore : "-"}
                  </Text>
                </View>
                <View style={styles.row}>
                  <Text style={styles.team} numberOfLines={1}>{m.away}</Text>
                  <Text style={styles.score}>
                    {m.awayScore != null ? m.awayScore : "-"}
                  </Text>
                </View>
              </View>
            ))
          )}
          <View style={{ height: 40 }} />
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 48 },
  title: { color: "#fff", fontSize: 24, fontWeight: "900", paddingHorizontal: 16 },
  sub: { color: "#a3a3a3", paddingHorizontal: 16, marginBottom: 12, marginTop: 4 },
  leagues: { paddingLeft: 12, marginBottom: 8, maxHeight: 40 },
  leagueChip: {
    backgroundColor: "#1a1a1a", borderRadius: 20, paddingHorizontal: 12,
    paddingVertical: 6, marginRight: 8, borderWidth: 1, borderColor: "#2a2a2a",
  },
  leagueText: { color: "#fff", fontSize: 12, fontWeight: "600" },
  tabs: { flexDirection: "row", paddingHorizontal: 12, marginBottom: 8, gap: 6 },
  tab: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  tabActive: { backgroundColor: "#ff6a00" },
  tabT: { color: "#a3a3a3", fontWeight: "600", fontSize: 13 },
  tabTActive: { color: "#fff" },
  match: {
    backgroundColor: "#141414", marginHorizontal: 12, marginBottom: 10,
    borderRadius: 12, padding: 14, borderWidth: 1, borderColor: "#2a2a2a",
  },
  matchTop: { flexDirection: "row", justifyContent: "space-between", marginBottom: 10 },
  league: { color: "#a3a3a3", fontSize: 12 },
  liveBadge: { backgroundColor: "#ef4444", borderRadius: 6, paddingHorizontal: 8, paddingVertical: 2 },
  liveText: { color: "#fff", fontSize: 11, fontWeight: "800" },
  minute: { color: "#a3a3a3", fontSize: 12 },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 6 },
  team: { color: "#fff", fontSize: 15, fontWeight: "600", flex: 1 },
  score: { color: "#fff", fontSize: 18, fontWeight: "900", width: 36, textAlign: "right" },
  newsCard: {
    backgroundColor: "#141414", marginHorizontal: 12, marginBottom: 10,
    borderRadius: 12, padding: 14, borderWidth: 1, borderColor: "#2a2a2a",
  },
  newsTitle: { color: "#fff", fontSize: 15, fontWeight: "700" },
  newsMeta: { color: "#a3a3a3", fontSize: 12, marginTop: 6 },
  empty: { color: "#a3a3a3", textAlign: "center", marginTop: 40 },
});
