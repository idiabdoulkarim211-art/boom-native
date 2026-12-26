import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { getMatchDetail } from "../../src/services/sports";

export default function MatchDetail() {
  const { id } = useLocalSearchParams();
  const m = getMatchDetail(id);
  const [tab, setTab] = useState("resume");
  const [half, setHalf] = useState("match");
  const stats = m.stats?.match || [];

  return (
    <View style={styles.root}>
      <View style={styles.top}>
        <TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←</Text></TouchableOpacity>
        <Text style={styles.title}>Statistiques</Text>
        <View style={{ width: 28 }} />
      </View>
      <Text style={styles.league}>{m.league}</Text>
      <View style={styles.scoreBox}>
        <Text style={styles.team}>{m.flagH} {m.home}</Text>
        <View style={{ alignItems: "center" }}>
          <Text style={styles.score}>{m.hs} - {m.as}</Text>
          <Text style={styles.min}>{m.status === "LIVE" ? m.minute : m.status}</Text>
        </View>
        <Text style={styles.team}>{m.away} {m.flagA}</Text>
      </View>

      <View style={styles.tabs}>
        {[{ id: "resume", t: "Resume" }, { id: "stats", t: "Stats" }, { id: "h2h", t: "H2H" }].map((x) => (
          <TouchableOpacity key={x.id} style={[styles.tab, tab === x.id && styles.tabOn]} onPress={() => setTab(x.id)}>
            <Text style={[styles.tabT, tab === x.id && { color: "#fff" }]}>{x.t}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView contentContainerStyle={{ padding: 14 }}>
        {tab === "resume" && m.events.map((e, i) => (
          <View key={i} style={styles.event}>
            <Text style={styles.emin}>{e.min}</Text>
            <Text style={styles.etext}>⚽ {e.text}</Text>
          </View>
        ))}
        {tab === "stats" && (
          <>
            <View style={styles.halfs}>
              {["match", "1MT", "2MT"].map((h) => (
                <TouchableOpacity key={h} style={[styles.half, half === h && styles.halfOn]} onPress={() => setHalf(h)}>
                  <Text style={{ color: "#fff", fontSize: 12, fontWeight: "600" }}>{h === "match" ? "Match" : h}</Text>
                </TouchableOpacity>
              ))}
            </View>
            {stats.map((s, i) => {
              const total = (s.l || 0) + (s.r || 0) || 1;
              const lp = (s.l / total) * 100;
              return (
                <View key={i} style={styles.stat}>
                  <View style={styles.statTop}>
                    <Text style={styles.sv}>{s.l}</Text>
                    <Text style={styles.sl}>{s.label}</Text>
                    <Text style={styles.sv}>{s.r}</Text>
                  </View>
                  <View style={styles.barBg}>
                    <View style={[styles.barL, { width: `${lp}%` }]} />
                    <View style={[styles.barR, { width: `${100 - lp}%` }]} />
                  </View>
                </View>
              );
            })}
          </>
        )}
        {tab === "h2h" && m.h2h.map((h, i) => (
          <View key={i} style={styles.event}>
            <Text style={styles.emin}>{h.date}</Text>
            <Text style={styles.etext}>{h.home} {h.hs}-{h.as} {h.away}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#0a0a0a", paddingTop: 48 },
  top: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 14 },
  back: { color: "#fff", fontSize: 28 },
  title: { color: "#fff", fontWeight: "800", fontSize: 17 },
  league: { color: "#a3a3a3", textAlign: "center", marginTop: 8, fontSize: 12 },
  scoreBox: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 20 },
  team: { color: "#fff", fontWeight: "700", fontSize: 14, flex: 1, textAlign: "center" },
  score: { color: "#fff", fontSize: 32, fontWeight: "900" },
  min: { color: "#ff6a00", marginTop: 4, fontWeight: "700" },
  tabs: { flexDirection: "row", paddingHorizontal: 12, gap: 6, marginBottom: 8 },
  tab: { flex: 1, padding: 10, borderRadius: 8, backgroundColor: "#141414", alignItems: "center" },
  tabOn: { backgroundColor: "#ff6a00" },
  tabT: { color: "#a3a3a3", fontWeight: "700" },
  event: { flexDirection: "row", gap: 12, marginBottom: 12, backgroundColor: "#141414", padding: 12, borderRadius: 10 },
  emin: { color: "#ff6a00", fontWeight: "700", width: 44 },
  etext: { color: "#fff", flex: 1 },
  halfs: { flexDirection: "row", gap: 6, marginBottom: 14 },
  half: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, backgroundColor: "#141414" },
  halfOn: { backgroundColor: "#ff6a00" },
  stat: { marginBottom: 14 },
  statTop: { flexDirection: "row", justifyContent: "space-between", marginBottom: 6 },
  sv: { color: "#fff", fontWeight: "700", width: 36, textAlign: "center" },
  sl: { color: "#a3a3a3", fontSize: 12, flex: 1, textAlign: "center" },
  barBg: { flexDirection: "row", height: 6, borderRadius: 3, overflow: "hidden", backgroundColor: "#222" },
  barL: { backgroundColor: "#ff6a00", height: 6 },
  barR: { backgroundColor: "#ffffff", height: 6 },
});
