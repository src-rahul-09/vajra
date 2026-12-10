import React from "react";
import { View, Text } from "react-native";
import { useApp } from "../store";
import { C } from "../theme";
import { BADGES } from "../data/content";
import { Screen, Panel, T } from "../components/ui";

export default function BadgesScreen() {
  const { stats } = useApp();
  const got = BADGES.filter((b) => b.test(stats)).length;

  return (
    <Screen bare>
      <Panel title={`ACHIEVEMENTS · ${got}/${BADGES.length}`}>
        <Text style={T.muted}>Milestones are earned through completed work, not purchased or assigned.</Text>
        {BADGES.map((b) => {
          const unlocked = b.test(stats);
          return (
            <View
              key={b.id}
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 10,
                paddingVertical: 12,
                borderBottomWidth: 1,
                borderBottomColor: C.lineSoft,
                opacity: unlocked ? 1 : 0.45,
              }}
            >
              <Text style={{ fontSize: 24, width: 34, color: unlocked ? C.gold : C.muted }}>{unlocked ? b.icon : "◇"}</Text>
              <View style={{ flex: 1 }}>
                <Text style={T.taskTitle}>{b.name}</Text>
                <Text style={T.muted}>{b.desc}</Text>
              </View>
              <Text style={[T.mutedTiny, unlocked && { color: C.gold }]}>{unlocked ? "UNLOCKED" : "LOCKED"}</Text>
            </View>
          );
        })}
      </Panel>
    </Screen>
  );
}
