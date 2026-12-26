import React from "react";
import { View, Text } from "react-native";
import { useApp } from "../store";
import { C } from "../theme";
import { levelProgress } from "../utils";
import { TASKS } from "../data/content";
import { Screen, Panel, Button, Meter, Stat, RankBadge, Row, T } from "../components/ui";

const ATTRS = [
  ["STR", "STRENGTH", C.red],
  ["INT", "INTELLIGENCE", C.cyan],
  ["VIT", "VITALITY", C.green],
  ["DEX", "DEXTERITY", C.cyan],
  ["WIS", "WISDOM", C.purple],
  ["CHA", "CHARISMA", C.gold],
  ["DISC", "DISCIPLINE", C.gold],
];

export default function StatusScreen({ navigation }) {
  const { data, stats, rank, level, day } = useApp();

  return (
    <Screen title="STATUS" tag="PLAYER" right={<RankBadge rank={rank} />}>
      <Panel title="PLAYER STATUS">
        <Row>
          <Text style={T.heading}>LEVEL {level}</Text>
          <Text style={T.gold}>{stats.xp} TEJAS</Text>
        </Row>
        <Meter value={levelProgress(stats.xp) * 100} max={100} />
        <Text style={T.mutedTiny}>PROGRESS TO LEVEL {level + 1}</Text>
      </Panel>

      <Panel title="ATTRIBUTES">
        <Text style={T.muted}>Attributes grow when you complete the related Sadhana.</Text>
        {ATTRS.map(([key, label, color]) => (
          <View key={key} style={{ marginTop: 14 }}>
            <Row>
              <Text style={T.body}>{label}</Text>
              <Text style={[T.cyan, { color }]}>{data.attributes[key] || 0}</Text>
            </Row>
            <Meter value={data.attributes[key] || 0} max={300} color={color} />
          </View>
        ))}
      </Panel>

      <Panel title="STATISTICS">
        <View style={{ flexDirection: "row" }}>
          <Stat value={stats.totalDone} label="SADHANA" />
          <Stat value={stats.perfectDays} label="PERFECT DAYS" />
          <Stat value={stats.bestStreak} label="BEST STREAK" />
        </View>
        <View style={{ flexDirection: "row", marginTop: 16 }}>
          <Stat value={stats.streak} label="CURRENT STREAK" />
          <Stat value={day} label="ASCENT DAY" />
          <Stat value={data.penalties.length} label="MISSED DAYS" />
        </View>
      </Panel>

      <Panel title="COMPLETION BY QUEST">
        {TASKS.map((t) => {
          const n = Object.values(data.completed).filter((o) => o[t.id]).length;
          return (
            <View key={t.id} style={{ marginTop: 10 }}>
              <Row>
                <Text style={T.body}>{t.title}</Text>
                <Text style={T.mutedTiny}>{n} clears</Text>
              </Row>
              <Meter value={n} max={100} />
            </View>
          );
        })}
      </Panel>

      <Button label="VIEW ACHIEVEMENTS" active onPress={() => navigation.navigate("Badges")} />
    </Screen>
  );
}
