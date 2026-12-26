import React from "react";
import { View, Text } from "react-native";
import { useApp } from "../store";
import { Screen, Panel, Button, Row, T } from "../components/ui";

export default function QuestDetailScreen({ route, navigation }) {
  const { tasks, done, toggleTask } = useApp();
  const t = tasks.find((x) => x.id === route.params.id);
  if (!t) return (\n    <Screen bare>\n      <Panel title="QUEST UNAVAILABLE">\n        <Text style={T.body}>This quest could not be found. It may have changed since you opened it.</Text>\n        <Button label="RETURN TO DAILY QUESTS" active onPress={() => navigation.goBack()} style={{ marginTop: 12 }} />\n      </Panel>\n    </Screen>\n  );
  const isDone = !!done[t.id];
  const attributeLabels = { STR: "Strength", INT: "Intelligence", VIT: "Vitality", DEX: "Dexterity", WIS: "Wisdom", CHA: "Charisma", DISC: "Discipline", CREATIVE: "Creative Practice" };

  return (
    <Screen bare>
      <Panel done={isDone}>
        <Text style={T.tag}>{t.category} QUEST</Text>
        <Text style={[T.taskTitle, { fontSize: 22 }]}>{t.projectTitle || t.title}</Text>
        {t.projectTitle ? (
          <Text style={[T.muted, { marginTop: 4 }]}>
            {t.title} · {t.projectType === "BIG PROJECT" ? `Big project ${t.projectNumber} of 10 · Part ${t.projectPart}` : `Small project ${t.projectNumber} of 80`}
          </Text>
        ) : null}
      </Panel>

      <Panel title="OBJECTIVE">
        <Text style={T.body}>{t.detail}</Text>
      </Panel>

      <Panel title="REWARDS">
        <Row>
          <Text style={T.body}>Tejas Points</Text>
          <Text style={T.gold}>+{t.xp}</Text>
        </Row>
        <Row style={{ marginTop: 8 }}>
          <Text style={T.body}>{attributeLabels[t.attr] || t.attr}</Text>
          <Text style={T.cyan}>+{t.attrXP}</Text>
        </Row>
        <Row style={{ marginTop: 8 }}>
          <Text style={T.body}>Time limit</Text>
          <Text style={T.cyan}>{t.minutes} MIN</Text>
        </Row>
      </Panel>

      <View style={{ gap: 10 }}>
        {t.guide ? <Button label="OPEN GUIDE" onPress={() => navigation.navigate("Guide", { id: t.guide })} /> : null}
        <Button label="START FOCUS SESSION" active onPress={() => navigation.navigate("Focus", { id: t.id })} />
        <Button label={isDone ? "CLEARED · TAP TO UNDO" : "MARK AS CLEARED"} onPress={() => toggleTask(t.id)} />
      </View>
    </Screen>
  );
}
