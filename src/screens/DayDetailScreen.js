import React from "react";
import { Text } from "react-native";
import { useApp } from "../store";
import { C } from "../theme";
import { prettyDate } from "../utils";
import { TASKS } from "../data/content";
import { Screen, Panel, Row, T } from "../components/ui";

export default function DayDetailScreen({ route, navigation }) {
  const { data } = useApp();
  const key = route.params.key;
  React.useLayoutEffect(() => navigation.setOptions({ title: key }), [key]);

  const done = data.completed[key] || {};
  const n = TASKS.filter((t) => done[t.id]).length;
  const missed = data.penalties.some((p) => p.date === key);
  const note = data.notes[key];
  const myDone = data.todos.filter((t) => t.doneOn?.[key]);

  return (
    <Screen bare>
      <Panel title={prettyDate(key).toUpperCase()}>
        <Text style={T.body}>{n}/7 Sadhana cleared{missed ? " · missed day recorded" : ""}</Text>
      </Panel>
      <Panel title="SADHANA">
        {TASKS.map((t) => (
          <Row key={t.id} style={{ paddingVertical: 7 }}>
            <Text style={T.body}>{t.title}</Text>
            <Text style={{ color: done[t.id] ? C.green : C.muted, fontSize: 18, fontWeight: "900" }}>
              {done[t.id] ? "✓" : "○"}
            </Text>
          </Row>
        ))}
      </Panel>
      {myDone.length > 0 && (
        <Panel title="MY QUESTS">
          {myDone.map((t) => (
            <Row key={t.id} style={{ paddingVertical: 6 }}>
              <Text style={[T.body, { flex: 1 }]}>{t.title}</Text>
              <Text style={{ color: C.green, fontSize: 18, fontWeight: "900" }}>✓</Text>
            </Row>
          ))}
        </Panel>
      )}
      <Panel title="CHRONICLE">
        <Text style={note ? T.body : T.muted}>{note || "No reflection saved for this day."}</Text>
      </Panel>
    </Screen>
  );
}
