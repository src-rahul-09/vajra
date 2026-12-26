import React, { useEffect, useState } from "react";
import { View, Text, TextInput, Alert, Switch, TouchableOpacity, StyleSheet } from "react-native";
import { useApp } from "../store";
import { C } from "../theme";
import { Screen, Panel, Button, Meter, Stat, RankBadge, Row, T } from "../components/ui";

export default function TodayScreen({ navigation }) {
  const {
    tasks, done, day, stats, rank, level, data, today,
    toggleTask, saveNote, recordMissed, todosToday, addTodo, toggleTodo, deleteTodo,
    missions, claimMission,
  } = useApp();
  const [note, setNote] = useState(data.notes[today] || "");
  const [draft, setDraft] = useState("");
  const [repeat, setRepeat] = useState(false);
  useEffect(() => setNote(data.notes[today] || ""), [today]);

  const cleared = tasks.filter((t) => done[t.id]).length;
  const myDone = todosToday.filter((t) => t.done).length;

  const onAdd = () => {
    if (addTodo(draft, repeat)) {
      setDraft("");
      setRepeat(false);
    }
  };
  const onDelete = (t) =>
    Alert.alert("Delete quest?", `"${t.title}"${t.repeat ? " will stop repeating." : " will be removed."}`, [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: () => deleteTodo(t.id) },
    ]);
  const onSave = () => {
    saveNote(note);
    Alert.alert("Chronicle saved", "Your reflection has been stored on this device.");
  };
  const onMissed = () =>
    Alert.alert(
      "Record a missed Sadhana?",
      "This is a reflection tool, not punishment. Missed work never means you should skip rest or overtrain.",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Record missed day", onPress: recordMissed },
      ],
    );

  return (
    <Screen
      title="DAILY QUESTS"
      tag={`PLAYER: ${(data.playerName || "UNNAMED").toUpperCase()}`}
      right={<Row style={{ alignItems: "center", gap: 8 }}><Button small label="NOTES" onPress={() => navigation.navigate("Notes")} /><Button small label="TASKS" onPress={() => navigation.navigate("Tasks")} /><RankBadge rank={rank} /></Row>}
    >
      <Panel title={`ASCENT DAY ${day}`}>
        <Text style={s.hero}>Become stronger.{"\n"}One day at a time.</Text>
        <Text style={T.muted}>No shortcuts. Keep the promises you make to yourself.</Text>
        <View style={s.stats}>
          <Stat value={`${cleared}/7`} label="CLEARED" />
          <Stat value={`LV ${level}`} label="LEVEL" />
          <Stat value={stats.streak} label="STREAK" />
        </View>
      </Panel>

      <Row style={{ marginBottom: 10 }}>
        <Text style={T.heading}>Today's Sadhana</Text>
        <Text style={T.mutedTiny}>CLEAR · EARN TEJAS</Text>
      </Row>

      {tasks.map((t, i) => (
        <Panel key={t.id} done={!!done[t.id]} onPress={() => navigation.navigate("QuestDetail", { id: t.id })}>
          <Row>
            <View style={{ flex: 1 }}>
              <Text style={T.tag}>{t.category} · {String(i + 1).padStart(2, "0")}</Text>
              <Text style={T.taskTitle}>{t.projectTitle || t.title}</Text>
              {t.projectTitle ? (
                <Text style={s.sub}>
                  {t.title} · {t.projectType === "BIG PROJECT" ? `Big ${t.projectNumber}/10 · Part ${t.projectPart}` : `Small ${t.projectNumber}/80`}
                </Text>
              ) : null}
            </View>
            <Text style={T.gold}>+{t.xp} TEJAS</Text>
          </Row>
          <Text style={[T.muted, { marginTop: 8 }]} numberOfLines={2}>{t.detail}</Text>
          <Row style={{ marginTop: 12 }}>
            <Text style={T.mutedTiny}>{t.minutes} MIN · +{t.attrXP} {t.attr.toUpperCase()}</Text>
            <View style={{ flexDirection: "row", gap: 8 }}>
              <Button small label="FOCUS" onPress={() => navigation.navigate("Focus", { id: t.id })} />
              <Button small active={!!done[t.id]} label={done[t.id] ? "CLEARED" : "COMPLETE"} onPress={() => toggleTask(t.id)} />
            </View>
          </Row>
        </Panel>
      ))}

      <Panel title={`MY QUESTS${todosToday.length ? ` · ${myDone}/${todosToday.length}` : ""}`}>
        <Text style={T.muted}>Add your own tasks. Each one you clear earns +10 Tejas and +1 Discipline.</Text>
        <TextInput
          value={draft}
          onChangeText={setDraft}
          placeholder="e.g. Revise notes for 30 minutes"
          placeholderTextColor={C.muted}
          maxLength={80}
          returnKeyType="done"
          onSubmitEditing={onAdd}
          style={[s.input, { minHeight: 0 }]}
        />
        <Row style={{ marginBottom: 10 }}>
          <Text style={T.body}>Repeat every day</Text>
          <Switch
            value={repeat}
            onValueChange={setRepeat}
            trackColor={{ false: C.lineSoft, true: "#1F5FA8" }}
            thumbColor={repeat ? C.glow : "#8FA3BF"}
          />
        </Row>
        <Button label="ADD QUEST" active={!!draft.trim()} onPress={onAdd} />

        {todosToday.length === 0 ? (
          <Text style={[T.muted, { marginTop: 12 }]}>No custom quests for today. Add one above.</Text>
        ) : (
          <View style={{ marginTop: 6 }}>
            {todosToday.map((t) => (
              <View key={t.id} style={s.todoRow}>
                <TouchableOpacity style={s.todoMain} onPress={() => toggleTodo(t.id)} accessible accessibilityRole="checkbox" accessibilityLabel={t.title} accessibilityState={{ checked: !!t.done }}>
                  <Text style={[s.check, t.done && { color: C.green }]}>{t.done ? "✓" : "○"}</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={[T.body, t.done && s.struck]}>{t.title}</Text>
                    <Text style={T.mutedTiny}>
                      {(t.priority || "medium").toUpperCase()} PRIORITY · {(t.repeatMode || (t.repeat ? "daily" : "none")).toUpperCase()}
                      {t.dueDate ? ` · DUE ${t.dueDate}` : t.date < today && !t.repeat ? " · CARRIED OVER" : ""}
                    </Text>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => onDelete(t)} accessible accessibilityRole="button" accessibilityLabel={`Delete ${t.title}`} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                  <Text style={s.del}>✕</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}
      </Panel>

      <Panel title="MISSION BOARD">
        <Text style={T.muted}>Complete missions to earn bonus XP and attribute points. Rewards can only be claimed once per period.</Text>
        {["daily", "weekly", "monthly"].map((period) => (
          <View key={period} style={{ marginTop: 14 }}>
            <Text style={T.tag}>{period.toUpperCase()} MISSIONS</Text>
            {missions.filter((mission) => mission.period === period).map((mission) => (
              <View key={mission.id} style={{ paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: C.lineSoft }}>
                <Text style={T.taskTitle}>{mission.title}</Text>
                <Text style={[T.muted, { marginTop: 3 }]}>{mission.description}</Text>
                <Meter value={mission.progress} max={mission.target} color={mission.claimed ? C.green : C.cyan} />
                <Row style={{ marginTop: 4, marginBottom: 9 }}>
                  <Text style={T.mutedTiny}>{mission.progress}/{mission.target} COMPLETE</Text>
                  <Text style={T.gold}>+{mission.rewardXP} XP · +{mission.attributeXP} {mission.attribute}</Text>
                </Row>
                <Button
                  small
                  active={mission.ready}
                  label={mission.claimed ? "REWARD CLAIMED" : mission.ready ? "CLAIM REWARD" : "IN PROGRESS"}
                  onPress={() => mission.ready && claimMission(mission.id)}
                />
              </View>
            ))}
          </View>
        ))}
      </Panel>

      <Panel title="WARRIOR'S CHRONICLE">
        <Text style={T.muted}>What did you learn or improve today?</Text>
        <TextInput
          value={note}
          onChangeText={setNote}
          multiline
          placeholder="Write one honest reflection..."
          placeholderTextColor={C.muted}
          style={s.input}
        />
        <Button label="SAVE REFLECTION" active onPress={onSave} />
      </Panel>

      <Panel title="MISSED A SADHANA?">
        <Text style={[T.muted, { marginBottom: 10 }]}>
          Record it honestly, identify the obstacle, then resume. No Tejas deductions, shame loops or punishment workouts.
        </Text>
        <Button label="RECORD MISSED DAY" onPress={onMissed} />
      </Panel>
    </Screen>
  );
}

const s = StyleSheet.create({
  hero: { color: C.text, fontSize: 26, fontWeight: "900", lineHeight: 32, marginBottom: 6 },
  stats: { flexDirection: "row", marginTop: 14 },
  sub: { color: C.glow, fontSize: 11, marginTop: 3 },
  input: {
    minHeight: 90,
    backgroundColor: C.bg,
    borderColor: C.line,
    borderWidth: 1,
    borderRadius: 3,
    color: C.text,
    padding: 10,
    textAlignVertical: "top",
    marginVertical: 10,
    fontSize: 13,
  },
  todoRow: { flexDirection: "row", alignItems: "center", paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: C.lineSoft, gap: 10 },
  todoMain: { flex: 1, flexDirection: "row", alignItems: "center", gap: 10 },
  check: { color: C.muted, fontSize: 22, fontWeight: "900", width: 24 },
  struck: { textDecorationLine: "line-through", color: C.muted },
  del: { color: C.red, fontSize: 16, fontWeight: "900" },
});
