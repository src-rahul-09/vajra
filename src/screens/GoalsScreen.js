import React, { useMemo, useState } from "react";
import { Alert, Text, TextInput, View } from "react-native";
import { useApp } from "../store";
import { isValidDateKey } from "../utils";
import { C } from "../theme";
import { Screen, Panel, Button, Meter, Row, Stat, T } from "../components/ui";

const inputStyle = {
  color: C.text,
  backgroundColor: C.panel2,
  borderWidth: 1,
  borderColor: C.lineSoft,
  borderRadius: 4,
  paddingHorizontal: 12,
  paddingVertical: 11,
  fontSize: 13,
  marginTop: 9,
};

export default function GoalsScreen({ navigation }) {
  const { data, addGoal, toggleGoal, deleteGoal } = useApp();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [filter, setFilter] = useState("active");
  const goals = data.goals || [];
  const completedCount = goals.filter((goal) => goal.completed).length;
  const activeCount = goals.length - completedCount;
  const visibleGoals = useMemo(
    () => goals.filter((goal) => filter === "all" || (filter === "completed" ? goal.completed : !goal.completed)),
    [goals, filter],
  );

  const handleAdd = () => {
    if (!title.trim()) {
      Alert.alert("Goal title required", "Give your goal a clear, specific name.");
      return;
    }
    if (dueDate.trim() && !isValidDateKey(dueDate.trim())) {
      Alert.alert("Check the date", "Use YYYY-MM-DD format, or leave the deadline empty.");
      return;
    }
    addGoal(title, description, dueDate);
    setTitle("");
    setDescription("");
    setDueDate("");
  };

  const confirmDelete = (id, name) => Alert.alert(
    "Delete this goal?",
    `"${name}" will be permanently removed from your goals list.`,
    [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: () => deleteGoal(id) },
    ],
  );

  return (
    <Screen title="GOALS" tag="LIFE MANAGEMENT" right={<Button small label="PROJECTS →" onPress={() => navigation.navigate("Projects")} />}>
      <Panel title="YOUR DIRECTION">
        <View style={{ flexDirection: "row" }}>
          <Stat value={goals.length} label="TOTAL GOALS" />
          <Stat value={activeCount} label="IN PROGRESS" color={C.cyan} />
          <Stat value={completedCount} label="COMPLETED" color={C.green} />
        </View>
        <Meter value={completedCount} max={Math.max(goals.length, 1)} color={C.green} />
        <Text style={T.mutedTiny}>{goals.length ? Math.round((completedCount / goals.length) * 100) : 0}% OF YOUR GOALS COMPLETED</Text>
      </Panel>

      <Panel title="DEFINE A NEW GOAL">
        <Text style={T.muted}>Choose an outcome worth working toward. Break it into projects and daily actions later.</Text>
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="Goal title — e.g. Build a portfolio"
          accessibilityLabel="Goal title"
          placeholderTextColor={C.muted}
          style={inputStyle}
          maxLength={90}
          returnKeyType="next"
        />
        <TextInput
          value={description}
          onChangeText={setDescription}
          placeholder="Why does this matter? (optional)"
          accessibilityLabel="Goal description"
          placeholderTextColor={C.muted}
          style={[inputStyle, { minHeight: 76, textAlignVertical: "top" }]}
          multiline
          maxLength={240}
        />
        <TextInput
          value={dueDate}
          onChangeText={setDueDate}
          placeholder="Target date: YYYY-MM-DD (optional)"
          accessibilityLabel="Goal target date in year month day format"
          placeholderTextColor={C.muted}
          style={inputStyle}
          maxLength={10}
        />
        <Button label="ADD GOAL" active style={{ marginTop: 12 }} onPress={handleAdd} />
      </Panel>

      <Panel title="GOAL REGISTER">
        <View style={{ flexDirection: "row", gap: 7, marginBottom: 12 }}>
          {[
            ["active", "ACTIVE"],
            ["completed", "COMPLETED"],
            ["all", "ALL"],
          ].map(([key, label]) => (
            <View key={key} style={{ flex: 1 }}>
              <Button small label={label} active={filter === key} onPress={() => setFilter(key)} />
            </View>
          ))}
        </View>

        {visibleGoals.length === 0 ? (
          <View style={{ paddingVertical: 24, alignItems: "center" }}>
            <Text style={{ color: C.glow, fontSize: 24, marginBottom: 8 }}>◇</Text>
            <Text style={T.body}>{filter === "completed" ? "No completed goals yet." : "No goals here yet."}</Text>
            <Text style={[T.muted, { textAlign: "center", marginTop: 5 }]}>Write down the destination. The next step can be small.</Text>
          </View>
        ) : visibleGoals.map((goal) => (
          <View key={goal.id} style={{ paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: C.lineSoft }}>
            <Row>
              <Text style={[T.taskTitle, { flex: 1, fontSize: 15, textDecorationLine: goal.completed ? "line-through" : "none", color: goal.completed ? C.muted : C.text }]}>
                {goal.completed ? "✓ " : "◇ "}{goal.title}
              </Text>
              <Text style={[T.mutedTiny, goal.completed && { color: C.green }]}>{goal.completed ? "DONE" : "ACTIVE"}</Text>
            </Row>
            {goal.description ? <Text style={[T.muted, { marginTop: 5 }]}>{goal.description}</Text> : null}
            <Row style={{ marginTop: 8 }}>
              <Text style={T.mutedTiny}>{goal.dueDate ? `TARGET · ${goal.dueDate}` : `CREATED · ${goal.createdAt}`}</Text>
              <View style={{ flexDirection: "row", gap: 7 }}>
                <Button small active={!goal.completed} label={goal.completed ? "REOPEN" : "COMPLETE"} onPress={() => toggleGoal(goal.id)} />
                <Button small danger label="DELETE" onPress={() => confirmDelete(goal.id, goal.title)} />
              </View>
            </Row>
          </View>
        ))}
      </Panel>
    </Screen>
  );
}
