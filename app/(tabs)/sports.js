import React, { useEffect, useState } from "react";
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, RefreshControl, ActivityIndicator,
} from "react-native";
import { router } from "expo-router";
import { fetchDay, NEWS } from "../../src/services/sports";

const DAYS = [
  { id: "yesterday", label: "HIER" },
  { id: "today", label: "AUJOURD'HUI" },
  { id: "tomorrow", label: "DEMAIN" },
];

export default function Sports() {
  const [day, setDay] = useState("today");
  const [tab, setTab] = useState("scores");
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = async (d = day) => {
    try {
      setMatches(await fetchDay(d));
    } catch (_) {
      setMatches([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => { setLoading(true); load(day); }, [day]);

  return (
    <View style={styles.root}>
      <Text style={styles.logo}>⚡ BOOM <Text style={{ color: "#fff" }}>SCORE</Text></Text>
      <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 6, paddingHorizontal: 12, marginBottom: 8 }}>
        {[
          ["News", "/sport-extra/news"],
          ["1X2", "/sport-extra/predict"],
          ["Favorite", "/sport-extra/favorite"],
          ["Buteurs", "/sport-extra/scorers"],
          ["Passeurs", "/sport-extra/assists"],
          ["Classement", "/sport-extra/table"],
          ["Compos", "/sport-extra/lineups"],
        ].map(([l, g]) => (
          <TouchableOpacity key={l} onPress={() => router.push(g)} style={{ backgroundColor: "#141414", borderRadius: 14, paddingHorizontal: 10, paddingVertical: 6 }}>
            <Text style={{ color: "#fff", fontSize: 11, fontWeight: "600" }}>{l}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.days}>
        {DAYS.map((d) => (
          <TouchableOpacity key={d.id} style={[styles.day, day === d.id && styles.dayOn]} onPress={() => setDay(d.id)}>
            <Text style={[styles.dayT, day === d.id && styles.dayTOn]}>{d.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.tabs}>
        {["scores", "actus", "pronos"].map((t) => (
          <TouchableOpacity key={t} style={[styles.tab, tab === t && styles.tabOn]} onPress={() => setTab(t)}>
            <Text style={[styles.tabT, tab === t && { color: "#fff" }]}>
              {t === "scores" ? "Scores" : t === "actus" ? "Actualites" : "Pronostics"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {loading ? (
        <ActivityIndicator color="#ff6a00" style={{ marginTop: 40 }} />
      ) : (
        <ScrollView refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); load(); }} tintColor="#ff6a00" />}>
          {tab === "actus" && NEWS.map((n) => (
            <View key={n.id} style={styles.card}>
              <Text style={styles.newsTitle}>{n.title}</Text>
              <Text style={styles.meta}>{n.cat} · {n.time}</Text>
            </View>
          ))}
          {tab === "pronos" && (
            <View style={styles.card}>
              <Text style={styles.newsTitle}>Niger vs Mali</Text>
              <View style={styles.pronoRow}>
                <View style={styles.pronoBox}><Text style={styles.pronoN}>1</Text><Text style={styles.pronoP}>46%</Text></View>
                <View style={styles.pronoBox}><Text style={styles.pronoN}>N</Text><Text style={styles.pronoP}>27%</Text></View>
                <View style={styles.pronoBox}><Text style={styles.pronoN}>2</Text><Text style={styles.pronoP}>27%</Text></View>
              </View>
              <Text style={styles.meta}>Analyse IA Boom Score · confiance 72%</Text>
            </View>
          )}
          {tab === "scores" && matches.map((m) => (
            <TouchableOpacity key={m.id} style={styles.card} onPress={() => router.push(`/match/${m.id}`)}>
              <View style={styles.cardTop}>
                <Text style={styles.league}>{m.league} · {m.country}</Text>
                {m.status === "LIVE" ? (
                  <View style={styles.live}><Text style={styles.liveT}>LIVE {m.time}</Text></View>
                ) : (
                  <Text style={styles.meta}>{m.time}</Text>
                )}
              </View>
              <View style={styles.row}>
                <Text style={styles.team}>{m.flagH || ""} {m.home}</Text>
                <Text style={styles.score}>{m.hs != null ? m.hs : "-"}</Text>
              </View>
              <View style={styles.row}>
                <Text style={styles.team}>{m.flagA || ""} {m.away}</Text>
                <Text style={styles.score}>{m.as != null ? m.as : "-"}</Text>
              </View>
            </TouchableOpacity>
          ))}
          <View style={{ height: 40 }} />
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 48 },
  logo: { color: "#ff6a00", fontSize: 22, fontWeight: "900", paddingHorizontal: 16, marginBottom: 10 },
  days: { flexDirection: "row", paddingHorizontal: 12, gap: 6, marginBottom: 8 },
  day: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, backgroundColor: "#141414" },
  dayOn: { backgroundColor: "#ff6a00" },
  dayT: { color: "#a3a3a3", fontWeight: "700", fontSize: 12 },
  dayTOn: { color: "#fff" },
  tabs: { flexDirection: "row", paddingHorizontal: 12, marginBottom: 8, gap: 6 },
  tab: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  tabOn: { backgroundColor: "#262626" },
  tabT: { color: "#a3a3a3", fontWeight: "600", fontSize: 13 },
  card: { backgroundColor: "#141414", marginHorizontal: 12, marginBottom: 10, borderRadius: 12, padding: 14, borderWidth: 1, borderColor: "#2a2a2a" },
  cardTop: { flexDirection: "row", justifyContent: "space-between", marginBottom: 10 },
  league: { color: "#a3a3a3", fontSize: 12 },
  live: { backgroundColor: "#ef4444", borderRadius: 6, paddingHorizontal: 8, paddingVertical: 2 },
  liveT: { color: "#fff", fontSize: 11, fontWeight: "800" },
  row: { flexDirection: "row", justifyContent: "space-between", marginBottom: 6 },
  team: { color: "#fff", fontSize: 15, fontWeight: "600", flex: 1 },
  score: { color: "#fff", fontSize: 18, fontWeight: "900", width: 36, textAlign: "right" },
  newsTitle: { color: "#fff", fontWeight: "700", fontSize: 15 },
  meta: { color: "#a3a3a3", fontSize: 12, marginTop: 6 },
  pronoRow: { flexDirection: "row", gap: 8, marginTop: 12 },
  pronoBox: { flex: 1, backgroundColor: "#1a1a1a", borderRadius: 10, padding: 12, alignItems: "center", borderWidth: 1, borderColor: "#ff6a00" },
  pronoN: { color: "#fff", fontWeight: "800", fontSize: 18 },
  pronoP: { color: "#ff6a00", marginTop: 4, fontWeight: "700" },
});
