import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useApp } from "../store";
import { C } from "../theme";
import { dateKey } from "../utils";
import { TASKS } from "../data/content";
import { Screen, Panel, Button, Row, T } from "../components/ui";

export default function CalendarScreen({ navigation }) {
  const { data, stats, today } = useApp();
  const [month, setMonth] = useState(new Date());
  const y = month.getFullYear(), m = month.getMonth();
  const label = month.toLocaleString("en-US", { month: "long", year: "numeric" });
  const offset = new Date(y, m, 1).getDay();
  const dim = new Date(y, m + 1, 0).getDate();
  const cells = Array.from({ length: offset + dim }, (_, i) => (i < offset ? null : i - offset + 1));

  return (
    <Screen title="QUEST LOG" tag="CALENDAR">
      <Panel>
        <Row>
          <Button small label="‹" onPress={() => setMonth(new Date(y, m - 1, 1))} />
          <Text style={T.heading}>{label}</Text>
          <Button small label="›" onPress={() => setMonth(new Date(y, m + 1, 1))} />
        </Row>
        <View style={s.grid}>
          {["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"].map((x) => (
            <Text key={x} style={s.weekday}>{x}</Text>
          ))}
          {cells.map((d, i) => {
            if (!d) return <View key={"e" + i} style={s.cell} />;
            const key = dateKey(y, m, d);
            const n = TASKS.filter((t) => data.completed[key]?.[t.id]).length;
            return (
              <TouchableOpacity
                key={key}
                onPress={() => navigation.navigate("DayDetail", { key })}
                style={[s.cell, n > 0 && s.partial, n === 7 && s.perfect, key === today && s.today]}
              >
                <Text style={s.num}>{d}</Text>
                {n > 0 && <Text style={s.count}>{n}/7</Text>}
              </TouchableOpacity>
            );
          })}
        </View>
        <Text style={[T.muted, { marginTop: 10 }]}>
          Green = all 7 cleared. Blue = at least one cleared. Outlined = today. Tap a day for details.
        </Text>
      </Panel>

      <Panel title="CONSISTENCY RECORD">
        <Text style={T.body}>
          {stats.totalDone} Sadhana cleared · {stats.perfectDays} perfect days · {stats.bestStreak} best streak
        </Text>
      </Panel>
    </Screen>
  );
}

const s = StyleSheet.create({
  grid: { flexDirection: "row", flexWrap: "wrap", marginTop: 16 },
  weekday: { width: "14.2857%", textAlign: "center", color: C.muted, fontSize: 9, fontWeight: "900", paddingBottom: 10 },
  cell: {
    width: "14.2857%",
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: C.bg,
    borderRadius: 3,
    backgroundColor: C.panel2,
  },
  partial: { backgroundColor: "#0F3A75" },
  perfect: { backgroundColor: "#0B5A48" },
  today: { borderColor: C.glow },
  num: { color: C.text, fontSize: 12, fontWeight: "800" },
  count: { color: "#D6F4FF", fontSize: 8, marginTop: 2 },
});
