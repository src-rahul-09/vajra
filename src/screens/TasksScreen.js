import React, { useMemo, useState } from "react";
import { Alert, Text, TextInput, View, TouchableOpacity } from "react-native";
import { useApp } from "../store";
import { isValidDateKey } from "../utils";
import { C } from "../theme";
import { Screen, Panel, Button, Meter, Row, Stat, T } from "../components/ui";

const inputStyle = {
  color: C.text, backgroundColor: C.panel2, borderWidth: 1, borderColor: C.lineSoft,
  borderRadius: 4, paddingHorizontal: 12, paddingVertical: 11, fontSize: 13, marginTop: 9,
};
const priorityColor = { high: C.red, medium: C.gold, low: C.muted };
const priorityRank = { high: 0, medium: 1, low: 2 };

export default function TasksScreen() {
  const { data, today, addTodo, toggleTodo, deleteTodo } = useApp();
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("medium");
  const [repeatMode, setRepeatMode] = useState("none");
  const [filter, setFilter] = useState("active");
  const tasks = data.todos || [];
  const doneToday = tasks.filter((task) => !!task.doneOn?.[today]).length;

  const visible = useMemo(() => {
    return tasks
      .filter((task) => filter === "all" || (filter === "completed" ? !!task.doneOn?.[today] : !task.doneOn?.[today]))
      .slice()
      .sort((a, b) => priorityRank[a.priority || "medium"] - priorityRank[b.priority || "medium"]
        || (a.dueDate || "9999-99-99").localeCompare(b.dueDate || "9999-99-99"));
  }, [tasks, filter, today]);

  const create = () => {
    if (!title.trim()) return Alert.alert("Task title required", "Give this task a clear action.");
    if (dueDate.trim() && !isValidDateKey(dueDate.trim())) {
      return Alert.alert("Check the date", "Use YYYY-MM-DD or leave the deadline empty.");
    }
    const ok = addTodo(title, repeatMode !== "none", { priority, dueDate, repeatMode });
    if (ok) { setTitle(""); setDueDate(""); setPriority("medium"); setRepeatMode("none"); }
  };

  const remove = (task) => Alert.alert("Delete task?", `"${task.title}" will be removed from your task list.`, [
    { text: "Cancel", style: "cancel" },
    { text: "Delete", style: "destructive", onPress: () => deleteTodo(task.id) },
  ]);

  return (
    <Screen title="TASK MANAGER" tag="DAILY EXECUTION">
      <Panel title="TASK OVERVIEW">
        <View style={{ flexDirection: "row" }}>
          <Stat value={tasks.length} label="TOTAL TASKS" />
          <Stat value={doneToday} label="DONE TODAY" color={C.green} />
          <Stat value={tasks.length - doneToday} label="OPEN TODAY" color={C.cyan} />
        </View>
        <Meter value={doneToday} max={Math.max(tasks.length, 1)} color={C.green} />
        <Text style={T.mutedTiny}>COMPLETION IS TRACKED PER DAY, INCLUDING RECURRING TASKS.</Text>
      </Panel>

      <Panel title="CREATE TASK">
        <TextInput value={title} onChangeText={setTitle} placeholder="What needs to get done?" accessibilityLabel="Task title" placeholderTextColor={C.muted} style={inputStyle} maxLength={100} returnKeyType="done" onSubmitEditing={create} />
        <TextInput value={dueDate} onChangeText={setDueDate} placeholder="Deadline · YYYY-MM-DD (optional)" accessibilityLabel="Task deadline in year month day format" placeholderTextColor={C.muted} style={inputStyle} maxLength={10} />
        <Text style={[T.mutedTiny, { marginTop: 13 }]}>PRIORITY</Text>
        <Row style={{ gap: 7, marginTop: 7 }}>
          {["low", "medium", "high"].map((value) => <View key={value} style={{ flex: 1 }}><Button small active={priority === value} label={value.toUpperCase()} onPress={() => setPriority(value)} /></View>)}
        </Row>
        <Text style={[T.mutedTiny, { marginTop: 13 }]}>SCHEDULE</Text>
        <Row style={{ gap: 7, marginTop: 7 }}>
          {[["none", "ONE-TIME"], ["daily", "DAILY"], ["weekly", "WEEKLY"]].map(([value, label]) => <View key={value} style={{ flex: 1 }}><Button small active={repeatMode === value} label={label} onPress={() => setRepeatMode(value)} /></View>)}
        </Row>
        <Button label="ADD TASK" active style={{ marginTop: 14 }} onPress={create} />
      </Panel>

      <Panel title="TASK REGISTER">
        <Row style={{ gap: 7, marginBottom: 12 }}>
          {[["active", "OPEN"], ["completed", "DONE TODAY"], ["all", "ALL"]].map(([value, label]) => <View key={value} style={{ flex: 1 }}><Button small active={filter === value} label={label} onPress={() => setFilter(value)} /></View>)}
        </Row>
        {!visible.length ? (
          <View style={{ alignItems: "center", paddingVertical: 22 }}>
            <Text style={{ color: C.glow, fontSize: 24 }}>◇</Text>
            <Text style={T.body}>No tasks in this view.</Text>
            <Text style={[T.muted, { marginTop: 5 }]}>A clear list makes the next action easier.</Text>
          </View>
        ) : visible.map((task) => {
          const completed = !!task.doneOn?.[today];
          const mode = task.repeatMode || (task.repeat ? "daily" : "none");
          const overdue = task.dueDate && task.dueDate < today && !completed;
          return (
            <View key={task.id} style={{ paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: C.lineSoft }}>
              <Row style={{ alignItems: "flex-start" }}>
                <TouchableOpacity onPress={() => toggleTodo(task.id)} accessible accessibilityRole="checkbox" accessibilityLabel={task.title} accessibilityState={{ checked: completed }} style={{ flexDirection: "row", flex: 1, gap: 10 }}>
                  <Text style={{ color: completed ? C.green : C.cyan, fontSize: 20 }}>{completed ? "✓" : "○"}</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={[T.body, completed && { color: C.muted, textDecorationLine: "line-through" }]}>{task.title}</Text>
                    <Text style={[T.mutedTiny, { marginTop: 4 }]}>
                      {(task.priority || "medium").toUpperCase()} PRIORITY · {mode === "none" ? "ONE-TIME" : mode.toUpperCase()}
                    </Text>
                    {task.dueDate ? <Text style={[T.mutedTiny, { marginTop: 3, color: overdue ? C.red : C.muted }]}>{overdue ? "OVERDUE · " : "DUE · "}{task.dueDate}</Text> : null}
                  </View>
                </TouchableOpacity>
                <View style={{ alignItems: "flex-end", gap: 7 }}>
                  <Text style={{ color: priorityColor[task.priority || "medium"], fontSize: 9, fontWeight: "900" }}>●</Text>
                  <TouchableOpacity onPress={() => remove(task)} accessible accessibilityRole="button" accessibilityLabel={`Delete ${task.title}`} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}><Text style={{ color: C.red, fontSize: 15, padding: 4 }}>×</Text></TouchableOpacity>
                </View>
              </Row>
            </View>
          );
        })}
      </Panel>
      <Text style={[T.mutedTiny, { textAlign: "center", marginBottom: 8 }]}>TASKS ARE STORED LOCALLY ON THIS DEVICE.</Text>
    </Screen>
  );
}
