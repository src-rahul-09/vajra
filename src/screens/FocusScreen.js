import React, { useEffect, useRef, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useApp } from "../store";
import { C, glowBox, glowText } from "../theme";
import { fmtTime } from "../utils";
import { Button, Meter, T } from "../components/ui";

export default function FocusScreen({ route, navigation }) {
  const { tasks, done, toggleTask } = useApp();
  const task = tasks.find((x) => x.id === route.params.id);
  const total = Math.max(1, Number(task?.minutes) || 1) * 60;

  const [seconds, setSeconds] = useState(total);
  const [running, setRunning] = useState(true);
  const left = useRef(total);
  const endAt = useRef(0);

  // Based on a wall-clock end time, so it stays accurate if the app is backgrounded.
  useEffect(() => {
    if (!running) return;
    endAt.current = Date.now() + left.current * 1000;
    const id = setInterval(() => {
      const remaining = Math.max(0, Math.round((endAt.current - Date.now()) / 1000));
      left.current = remaining;
      setSeconds(remaining);
      if (remaining === 0) setRunning(false);
    }, 500);
    return () => clearInterval(id);
  }, [running]);

  if (!task) {
    return (
      <SafeAreaView style={s.safe}>
        <View style={s.wrap}>
          <Text style={T.heading}>QUEST UNAVAILABLE</Text>
          <Text style={[T.muted, { textAlign: "center" }]}>This focus session is no longer available. Return to your daily quests and choose another activity.</Text>
          <Button label="RETURN" active onPress={() => navigation.goBack()} />
        </View>
      </SafeAreaView>
    );
  }

  const finished = seconds === 0;
  const isDone = !!done[task.id];

  return (
    <SafeAreaView style={s.safe}>
      <View style={s.wrap}>
        <Text style={T.tag}>[ FOCUS SESSION ]</Text>
        <Text style={[T.taskTitle, { textAlign: "center", fontSize: 18 }]}>{task.projectTitle || task.title}</Text>

        <View style={s.ring}>
          <Text style={s.timer}>{fmtTime(seconds)}</Text>
          <Text style={T.mutedTiny}>{finished ? "TIME UP" : running ? "IN PROGRESS" : "PAUSED"}</Text>
        </View>

        <View style={{ width: "100%" }}>
          <Meter value={total - seconds} max={total} />
        </View>
        <Text style={[T.muted, { textAlign: "center", marginTop: 6 }]}>
          One task. Full attention. Begin again when the timer ends.
        </Text>

        <View style={s.actions}>
          {!finished && (
            <Button label={running ? "PAUSE" : "RESUME"} active onPress={() => setRunning((v) => !v)} />
          )}
          {finished && !isDone && (
            <Button label="CLEAR THIS QUEST" active onPress={() => { toggleTask(task.id); navigation.goBack(); }} />
          )}
          <Button label="CLOSE" onPress={() => navigation.goBack()} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  wrap: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24, gap: 14 },
  ring: {
    width: 250,
    height: 250,
    borderRadius: 125,
    borderWidth: 2,
    borderColor: C.cyan,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 20,
    backgroundColor: C.panel,
    ...glowBox,
    shadowOpacity: 0.7,
    shadowRadius: 22,
  },
  timer: { color: C.glow, fontSize: 56, fontWeight: "900", fontVariant: ["tabular-nums"], ...glowText },
  actions: { flexDirection: "row", gap: 10, marginTop: 14 },
});
