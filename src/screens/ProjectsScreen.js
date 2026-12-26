import React, { useMemo, useState } from "react";
import { Alert, Text, TextInput, TouchableOpacity, View } from "react-native";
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

const statusLabel = { active: "ACTIVE", paused: "PAUSED", completed: "COMPLETED" };

export default function ProjectsScreen() {
  const { data, addProject, updateProjectStatus, addProjectTask, toggleProjectTask, deleteProject } = useApp();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [goalId, setGoalId] = useState("");
  const [filter, setFilter] = useState("all");
  const [taskDrafts, setTaskDrafts] = useState({});
  const projects = data.projects || [];
  const goals = data.goals || [];
  const completed = projects.filter((p) => p.status === "completed").length;
  const active = projects.filter((p) => p.status === "active").length;
  const visible = useMemo(() => projects.filter((p) => filter === "all" || p.status === filter), [projects, filter]);

  const create = () => {
    if (!title.trim()) return Alert.alert("Project title required", "Give this project a clear name.");
    if (dueDate.trim() && !isValidDateKey(dueDate.trim())) {
      return Alert.alert("Check the date", "Use YYYY-MM-DD or leave the deadline empty.");
    }
    addProject(title, description, goalId, dueDate);
    setTitle(""); setDescription(""); setDueDate(""); setGoalId("");
  };

  const confirmDelete = (project) => Alert.alert(
    "Delete project?",
    `"${project.title}" and its task list will be removed.`,
    [{ text: "Cancel", style: "cancel" }, { text: "Delete", style: "destructive", onPress: () => deleteProject(project.id) }],
  );

  return (
    <Screen title="PROJECTS" tag="EXECUTION BOARD">
      <Panel title="PROJECT OVERVIEW">
        <View style={{ flexDirection: "row" }}>
          <Stat value={projects.length} label="TOTAL" />
          <Stat value={active} label="ACTIVE" color={C.cyan} />
          <Stat value={completed} label="COMPLETED" color={C.green} />
        </View>
        <Text style={[T.muted, { marginTop: 10 }]}>Turn a goal into a sequence of finished work. Progress is measured by completed project tasks.</Text>
      </Panel>

      <Panel title="CREATE PROJECT">
        <TextInput value={title} onChangeText={setTitle} placeholder="Project name" placeholderTextColor={C.muted} style={inputStyle} maxLength={90} />
        <TextInput value={description} onChangeText={setDescription} placeholder="What will this project deliver? (optional)" placeholderTextColor={C.muted} style={[inputStyle, { minHeight: 68, textAlignVertical: "top" }]} multiline maxLength={240} />
        <TextInput value={dueDate} onChangeText={setDueDate} placeholder="Target date: YYYY-MM-DD (optional)" placeholderTextColor={C.muted} style={inputStyle} maxLength={10} />
        {goals.length > 0 ? (
          <View style={{ marginTop: 12 }}>
            <Text style={T.mutedTiny}>LINK TO A GOAL (OPTIONAL)</Text>
            <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 7, marginTop: 8 }}>
              <Button small active={!goalId} label="NO LINK" onPress={() => setGoalId("")} />
              {goals.filter((g) => !g.completed).map((goal) => (
                <Button key={goal.id} small active={goalId === goal.id} label={goal.title.length > 18 ? goal.title.slice(0, 18) + "…" : goal.title} onPress={() => setGoalId(goal.id)} />
              ))}
            </View>
          </View>
        ) : <Text style={[T.mutedTiny, { marginTop: 10 }]}>CREATE A GOAL FIRST TO LINK IT HERE.</Text>}
        <Button label="CREATE PROJECT" active style={{ marginTop: 13 }} onPress={create} />
      </Panel>

      <Panel title="PROJECT REGISTER">
        <View style={{ flexDirection: "row", gap: 7, marginBottom: 10 }}>
          {[["all", "ALL"], ["active", "ACTIVE"], ["paused", "PAUSED"], ["completed", "DONE"]].map(([key, label]) => (
            <View key={key} style={{ flex: 1 }}><Button small active={filter === key} label={label} onPress={() => setFilter(key)} /></View>
          ))}
        </View>
        {!visible.length ? (
          <View style={{ paddingVertical: 22, alignItems: "center" }}>
            <Text style={{ color: C.glow, fontSize: 24, marginBottom: 7 }}>◇</Text>
            <Text style={T.body}>No projects in this view.</Text>
            <Text style={[T.muted, { textAlign: "center", marginTop: 5 }]}>Start with one meaningful piece of work.</Text>
          </View>
        ) : visible.map((project) => {
          const tasks = project.tasks || [];
          const done = tasks.filter((task) => task.completed).length;
          const linkedGoal = goals.find((goal) => goal.id === project.goalId);
          return (
            <View key={project.id} style={{ paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: C.lineSoft }}>
              <Row>
                <Text style={[T.taskTitle, { flex: 1, fontSize: 15 }]}>{project.title}</Text>
                <Text style={[T.mutedTiny, { color: project.status === "completed" ? C.green : project.status === "paused" ? C.gold : C.cyan }]}>{statusLabel[project.status] || "ACTIVE"}</Text>
              </Row>
              {project.description ? <Text style={[T.muted, { marginTop: 5 }]}>{project.description}</Text> : null}
              {linkedGoal ? <Text style={[T.mutedTiny, { marginTop: 7 }]}>GOAL · {linkedGoal.title}</Text> : null}
              <Row style={{ marginTop: 8 }}>
                <Text style={T.mutedTiny}>{done}/{tasks.length} TASKS COMPLETE</Text>
                <Text style={T.mutedTiny}>{project.dueDate ? "DUE · " + project.dueDate : "NO DEADLINE"}</Text>
              </Row>
              <Meter value={done} max={Math.max(tasks.length, 1)} color={C.green} />
              <View style={{ flexDirection: "row", gap: 6, marginTop: 9, flexWrap: "wrap" }}>
                {project.status !== "active" ? <Button small label="SET ACTIVE" onPress={() => updateProjectStatus(project.id, "active")} /> : null}
                {project.status !== "paused" ? <Button small label="PAUSE" onPress={() => updateProjectStatus(project.id, "paused")} /> : null}
                {project.status !== "completed" ? <Button small active label="MARK DONE" onPress={() => updateProjectStatus(project.id, "completed")} /> : null}
                <Button small danger label="DELETE" onPress={() => confirmDelete(project)} />
              </View>
              <View style={{ marginTop: 13, paddingTop: 10, borderTopWidth: 1, borderTopColor: C.lineSoft }}>
                <Text style={T.tag}>TASK BREAKDOWN</Text>
                <View style={{ flexDirection: "row", gap: 7, alignItems: "center" }}>
                  <TextInput
                    value={taskDrafts[project.id] || ""}
                    onChangeText={(value) => setTaskDrafts((p) => ({ ...p, [project.id]: value }))}
                    placeholder="Add a task or milestone"
                    placeholderTextColor={C.muted}
                    style={[inputStyle, { flex: 1, marginTop: 8 }]}
                    maxLength={100}
                    onSubmitEditing={() => {
                      if (addProjectTask(project.id, taskDrafts[project.id] || "")) setTaskDrafts((p) => ({ ...p, [project.id]: "" }));
                    }}
                    returnKeyType="done"
                  />
                  <Button small active label="ADD" style={{ marginTop: 8 }} onPress={() => {
                    if (addProjectTask(project.id, taskDrafts[project.id] || "")) setTaskDrafts((p) => ({ ...p, [project.id]: "" }));
                  }} />
                </View>
                {tasks.map((task) => (
                  <TouchableOpacity key={task.id} onPress={() => toggleProjectTask(project.id, task.id)} activeOpacity={0.75} accessible accessibilityRole="checkbox" accessibilityLabel={task.title} accessibilityState={{ checked: !!task.completed }} style={{ flexDirection: "row", alignItems: "center", minHeight: 44, paddingVertical: 8 }}>
                    <Text style={{ color: task.completed ? C.green : C.cyan, fontSize: 17, marginRight: 9 }}>{task.completed ? "☑" : "□"}</Text>
                    <Text style={[T.body, { flex: 1, textDecorationLine: task.completed ? "line-through" : "none", color: task.completed ? C.muted : C.text }]}>{task.title}</Text>
                  </TouchableOpacity>
                ))}
                {!tasks.length ? <Text style={[T.muted, { marginTop: 8 }]}>No tasks yet. Add the first concrete step above.</Text> : null}
              </View>
            </View>
          );
        })}
      </Panel>
    </Screen>
  );
}
