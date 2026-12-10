import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useApp } from "../store";
import { C } from "../theme";
import { CHALLENGES, ROADMAPS } from "../data/content";
import { Screen, Panel, Button, Meter, Row, T } from "../components/ui";

export default function RoadmapScreen({ navigation }) {
  const { data, toggleRoadmap } = useApp();
  const [type, setType] = useState("c");
  const completed = ROADMAPS.filter((r) => data.roadmap[r.id]).length;

  return (
    <Screen title="SKILL PATH" tag="ROADMAP">
      <Panel title="GUIDES">
        <Text style={[T.muted, { marginBottom: 10 }]}>Step-by-step help for the skills you practise daily.</Text>
        <View style={{ gap: 8 }}>
          <Button label="WORKOUT GUIDE" onPress={() => navigation.navigate("Guide", { id: "workout" })} />
          <Button label="DRAWING GUIDE" onPress={() => navigation.navigate("Guide", { id: "drawing" })} />
          <Button label="HANDWRITING GUIDE" onPress={() => navigation.navigate("Guide", { id: "handwriting" })} />
        </View>
      </Panel>

      <Panel title="CODING CHALLENGE BOARD">
        <Text style={[T.muted, { marginBottom: 10 }]}>
          Pick one challenge and solve it inside your coding hour. Write the solution yourself.
        </Text>
        <View style={{ flexDirection: "row", gap: 8, marginBottom: 6 }}>
          <Button small active={type === "c"} label="C" onPress={() => setType("c")} />
          <Button small active={type === "python"} label="PYTHON" onPress={() => setType("python")} />
        </View>
        {CHALLENGES[type].map((x, i) => (
          <View key={x} style={{ flexDirection: "row", gap: 10, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: C.lineSoft }}>
            <Text style={[T.cyan, { width: 24 }]}>{String(i + 1).padStart(2, "0")}</Text>
            <Text style={T.body}>{x}</Text>
          </View>
        ))}
      </Panel>

      <Panel title="SKILL MILESTONES">
        <Text style={[T.muted, { marginBottom: 6 }]}>
          Tick off skills as you can demonstrate them without following a tutorial line by line.
        </Text>
        {ROADMAPS.map((r) => (
          <TouchableOpacity
            key={r.id}
            onPress={() => toggleRoadmap(r.id)}
            style={{ flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 11, borderBottomWidth: 1, borderBottomColor: C.lineSoft }}
          >
            <View style={{ flex: 1 }}>
              <Text style={T.taskTitle}>{r.name}</Text>
              <Text style={T.muted}>{r.desc}</Text>
            </View>
            <Text style={{ fontSize: 22, fontWeight: "900", color: data.roadmap[r.id] ? C.green : C.muted }}>
              {data.roadmap[r.id] ? "✓" : "○"}
            </Text>
          </TouchableOpacity>
        ))}
        <Meter value={completed} max={ROADMAPS.length} />
        <Text style={T.mutedTiny}>{completed}/{ROADMAPS.length} milestones completed</Text>
      </Panel>
    </Screen>
  );
}
