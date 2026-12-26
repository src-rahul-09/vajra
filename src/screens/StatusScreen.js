import React from "react";
import { View, Text } from "react-native";
import { useApp } from "../store";
import { C } from "../theme";
import { levelProgress } from "../utils";
import { TASKS } from "../data/content";
import { ATTRIBUTE_META, SKILL_TREES, rankTitle } from "../data/progression";
import { Screen, Panel, Button, Meter, Stat, RankBadge, Row, T } from "../components/ui";

export default function StatusScreen({ navigation }) {
  const { data, stats, rank, level, day, unlockSkill } = useApp();
  const xpIntoLevel = stats.xp % 150;
  const unlockedCount = Object.keys(data.unlockedSkills || {}).filter((id) => data.unlockedSkills[id]).length;

  return (
    <Screen title="CHARACTER" tag="ASCEND PROFILE" right={<RankBadge rank={rank} />}>
      <Panel title="CHARACTER PROFILE">
        <View style={{ flexDirection: "row", alignItems: "center", gap: 14 }}>
          <View style={{ width: 68, height: 68, borderRadius: 34, borderWidth: 2, borderColor: C.gold, backgroundColor: C.panel2, alignItems: "center", justifyContent: "center" }}>
            <Text style={{ color: C.gold, fontSize: 27, fontWeight: "900" }}>{(data.playerName || "A").trim().charAt(0).toUpperCase()}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={T.heading}>{data.playerName || "Unnamed Ascendant"}</Text>
            <Text style={T.gold}>{rank} RANK · {rankTitle(rank)}</Text>
            <Text style={T.mutedTiny}>ASCENT DAY {day}</Text>
          </View>
        </View>
        <View style={{ marginTop: 18 }}>
          <Row>
            <Text style={T.body}>LEVEL {level}</Text>
            <Text style={T.gold}>{stats.xp} TOTAL XP</Text>
          </Row>
          <Meter value={xpIntoLevel} max={150} color={C.gold} />
          <Row>
            <Text style={T.mutedTiny}>{xpIntoLevel}/150 XP</Text>
            <Text style={T.mutedTiny}>{150 - xpIntoLevel} XP TO NEXT LEVEL</Text>
          </Row>
        </View>
        <View style={{ flexDirection: "row", marginTop: 18 }}>
          <Stat value={stats.streak} label="STREAK" color={C.gold} />
          <Stat value={stats.totalDone} label="QUESTS CLEARED" />
          <Stat value={unlockedCount} label="SKILLS UNLOCKED" color={C.purple} />
        </View>
      </Panel>

      <Panel title="ATTRIBUTE PROFILE">
        <Text style={T.muted}>These attributes reflect the habits and skills you train through real-world actions.</Text>
        {ATTRIBUTE_META.map((attribute) => {
          const value = data.attributes?.[attribute.key] || 0;
          return (
            <View key={attribute.key} style={{ marginTop: 15 }}>
              <Row>
                <View style={{ flex: 1 }}>
                  <Text style={[T.body, { fontWeight: "800" }]}>{attribute.name.toUpperCase()} · {attribute.key}</Text>
                  <Text style={T.mutedTiny}>{attribute.subtitle}</Text>
                </View>
                <Text style={[T.cyan, { color: attribute.color, fontSize: 16 }]}>{value}</Text>
              </Row>
              <Meter value={value} max={100} color={attribute.color} />
            </View>
          );
        })}
        <View style={{ marginTop: 16, paddingTop: 12, borderTopWidth: 1, borderTopColor: C.lineSoft }}>
          <Row>
            <Text style={T.body}>CREATIVE PRACTICE</Text>
            <Text style={[T.cyan, { color: C.gold }]}>{data.creativeProgress || 0}</Text>
          </Row>
          <Text style={T.mutedTiny}>A separate creative skill record — not one of the seven core attributes.</Text>
        </View>
      </Panel>

      <Panel title="SKILL TREES">
        <Text style={T.muted}>Unlock skills by reaching both the required character level and attribute score. Skills currently mark milestones; they do not grant automatic gameplay bonuses.</Text>
        {ATTRIBUTE_META.map((attribute) => (
          <View key={attribute.key} style={{ marginTop: 18 }}>
            <Text style={[T.tag, { color: attribute.color }]}>{attribute.key} · {attribute.name.toUpperCase()}</Text>
            {SKILL_TREES.filter((skill) => skill.attribute === attribute.key).map((skill) => {
              const unlocked = !!data.unlockedSkills?.[skill.id];
              const attributeValue = data.attributes?.[attribute.key] || 0;
              const ready = attributeValue >= skill.required && level >= skill.level;
              return (
                <View key={skill.id} style={{ paddingVertical: 11, borderBottomWidth: 1, borderBottomColor: C.lineSoft }}>
                  <Row>
                    <Text style={[T.taskTitle, { flex: 1, fontSize: 14 }]}>{unlocked ? "✦ " : "◇ "}{skill.name}</Text>
                    <Text style={[T.mutedTiny, unlocked && { color: C.gold }]}>{unlocked ? "UNLOCKED" : "LOCKED"}</Text>
                  </Row>
                  <Text style={[T.muted, { marginTop: 3 }]}>{skill.description}</Text>
                  <Text style={[T.mutedTiny, { marginTop: 5 }]}>REQUIRES · LV {skill.level} · {skill.required} {skill.attribute}</Text>
                  {!unlocked ? (
                    <Button
                      small
                      active={ready}
                      style={{ marginTop: 8 }}
                      label={ready ? "UNLOCK SKILL" : "REQUIREMENTS NOT MET"}
                      onPress={() => ready && unlockSkill(skill.id)}
                    />
                  ) : null}
                </View>
              );
            })}
          </View>
        ))}
      </Panel>

      <Panel title="LIFETIME STATISTICS">
        <View style={{ flexDirection: "row" }}>
          <Stat value={stats.totalDone} label="CORE QUESTS" />
          <Stat value={stats.perfectDays} label="PERFECT DAYS" />
          <Stat value={stats.bestStreak} label="BEST STREAK" />
        </View>
        <View style={{ flexDirection: "row", marginTop: 16 }}>
          <Stat value={stats.todosDone} label="PERSONAL QUESTS" />
          <Stat value={data.penalties.length} label="MISSED DAYS" />
          <Stat value={day} label="ASCENT DAY" />
        </View>
      </Panel>

      <Panel title="QUEST HISTORY">
        {TASKS.map((task) => {
          const count = Object.values(data.completed).filter((entry) => entry[task.id]).length;
          return (
            <View key={task.id} style={{ marginTop: 10 }}>
              <Row>
                <Text style={T.body}>{task.title}</Text>
                <Text style={T.mutedTiny}>{count} CLEARS</Text>
              </Row>
              <Meter value={count} max={100} />
            </View>
          );
        })}
      </Panel>

      <Button label="VIEW ACHIEVEMENTS" active onPress={() => navigation.navigate("Badges")} />
    </Screen>
  );
}
