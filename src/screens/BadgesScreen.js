import React from "react";
import { View, Text } from "react-native";
import { useApp } from "../store";
import { C } from "../theme";
import { BADGES } from "../data/content";
import { Screen, Panel, T, Meter, Row } from "../components/ui";

export default function BadgesScreen() {
  const { stats, level, rank, data } = useApp();
  const unlockedSkills = Object.values(data.unlockedSkills || {}).filter(Boolean).length;
  const milestones = [
    { id: "rank-d", name: "Beyond the Beginning", desc: "Reach level 11 and attain D Rank.", icon: "◆", test: level >= 11 },
    { id: "rank-c", name: "Proven Resolve", desc: "Reach level 21 and attain C Rank.", icon: "⬟", test: level >= 21 },
    { id: "rank-b", name: "Battle-Hardened", desc: "Reach level 36 and attain B Rank.", icon: "♜", test: level >= 36 },
    { id: "rank-a", name: "Elite Ascent", desc: "Reach level 51 and attain A Rank.", icon: "♛", test: level >= 51 },
    { id: "rank-s", name: "S-Rank Ascendant", desc: "Reach level 71 and attain S Rank.", icon: "✧", test: level >= 71 },
    { id: "skill-one", name: "First Awakening", desc: "Unlock your first skill-tree milestone.", icon: "✦", test: unlockedSkills >= 1 },
    { id: "skill-seven", name: "Pathfinder", desc: "Unlock 7 skills across your progression trees.", icon: "⚡", test: unlockedSkills >= 7 },
    { id: "skill-all", name: "Master of Paths", desc: "Unlock all 14 skill-tree milestones.", icon: "✺", test: unlockedSkills >= 14 },
  ];
  const all = [
    ...BADGES.map((badge) => ({ ...badge, unlocked: badge.test(stats) })),
    ...milestones.map((badge) => ({ ...badge, unlocked: badge.test })),
  ];
  const got = all.filter((badge) => badge.unlocked).length;

  return (
    <Screen bare>
      <Panel title={`ACHIEVEMENTS · ${got}/${all.length}`}>
        <Text style={T.muted}>Milestones are earned through completed work and progression. Ranks and badges mark consistency, not human worth.</Text>
        <View style={{ marginTop: 14 }}>
          <Row>
            <Text style={T.mutedTiny}>COLLECTION PROGRESS</Text>
            <Text style={T.gold}>{got}/{all.length}</Text>
          </Row>
          <Meter value={got} max={all.length} color={C.gold} />
        </View>
        {all.map((badge) => (
          <View
            key={badge.id}
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 10,
              paddingVertical: 12,
              borderBottomWidth: 1,
              borderBottomColor: C.lineSoft,
              opacity: badge.unlocked ? 1 : 0.45,
            }}
          >
            <Text style={{ fontSize: 24, width: 34, color: badge.unlocked ? C.gold : C.muted }}>{badge.unlocked ? badge.icon : "◇"}</Text>
            <View style={{ flex: 1 }}>
              <Text style={T.taskTitle}>{badge.name}</Text>
              <Text style={T.muted}>{badge.desc}</Text>
            </View>
            <Text style={[T.mutedTiny, badge.unlocked && { color: C.gold }]}>{badge.unlocked ? "UNLOCKED" : "LOCKED"}</Text>
          </View>
        ))}
      </Panel>
      <Panel title="CURRENT EVOLUTION">
        <Text style={T.heading}>LEVEL {level} · {rank} RANK</Text>
        <Text style={T.muted}>Current skill rank: {rank}. Keep completing meaningful work to reach the next stage.</Text>
        <Text style={[T.gold, { marginTop: 8 }]}>{unlockedSkills} / 14 SKILL MILESTONES UNLOCKED</Text>
      </Panel>
    </Screen>
  );
}
