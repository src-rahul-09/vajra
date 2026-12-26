import React, { useMemo, useState } from "react";
import { Text, TouchableOpacity, View, StyleSheet } from "react-native";
import { useApp } from "../store";
import { C } from "../theme";
import { dateKey, prettyDate, todoVisible } from "../utils";
import { TASKS } from "../data/content";
import { Screen, Panel, Button, Row, Stat, T } from "../components/ui";


export default function CalendarScreen({ navigation }) {
  const { data, stats, today } = useApp();
  const [month, setMonth] = useState(() => new Date());
  const [selected, setSelected] = useState(today);
  const y = month.getFullYear();
  const m = month.getMonth();
  const monthLabel = month.toLocaleString("en-US", { month: "long", year: "numeric" });
  const offset = new Date(y, m, 1).getDay();
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const cells = Array.from({ length: offset + daysInMonth }, (_, index) => index < offset ? null : index - offset + 1);

  const agenda = useMemo(() => {
    const completedHabits = TASKS.filter((task) => data.completed?.[selected]?.[task.id]);
    const personalTasks = (data.todos || []).filter((task) => todoVisible(task, selected));
    const dueTasks = personalTasks.filter((task) => task.dueDate === selected);
    const goals = (data.goals || []).filter((goal) => goal.dueDate === selected);
    const projects = (data.projects || []).filter((project) => project.dueDate === selected);
    const journal = data.notes?.[selected] || "";
    return { completedHabits, personalTasks, dueTasks, goals, projects, journal };
  }, [data, selected]);

  const monthHabits = (key) => TASKS.filter((task) => data.completed?.[key]?.[task.id]).length;
  const hasSchedule = (key) =>
    (data.todos || []).some((task) => task.dueDate === key) ||
    (data.goals || []).some((goal) => goal.dueDate === key) ||
    (data.projects || []).some((project) => project.dueDate === key);

  const changeMonth = (delta) => {
    const next = new Date(y, m + delta, 1);
    setMonth(next);
    setSelected(dateKey(next.getFullYear(), next.getMonth(), 1));
  };

  return (
    <Screen title="CALENDAR" tag="SCHEDULE & HISTORY">
      <Panel title="YOUR TIMELINE">
        <Row>
          <Button small label="‹" onPress={() => changeMonth(-1)} />
          <Text style={T.heading}>{monthLabel}</Text>
          <Button small label="›" onPress={() => changeMonth(1)} />
        </Row>
        <View style={s.grid}>
          {["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"].map((label) => (
            <Text key={label} style={s.weekday}>{label}</Text>
          ))}
          {cells.map((day, index) => {
            if (!day) return <View key={`blank-${index}`} style={s.cell} />;
            const key = dateKey(y, m, day);
            const completed = monthHabits(key);
            const selectedDay = selected === key;
            const scheduled = hasSchedule(key);
            return (
              <TouchableOpacity
                key={key}
                onPress={() => setSelected(key)}
                onLongPress={() => navigation.navigate("DayDetail", { key })}
                activeOpacity={0.75}
                accessible
                accessibilityRole="button"
                accessibilityLabel={`${prettyDate(key)}${completed ? `, ${completed} habits completed` : ""}${scheduled ? ", deadline scheduled" : ""}${key === today ? ", today" : ""}`}
                accessibilityState={{ selected: selectedDay }}
                style={[
                  s.cell,
                  completed > 0 && s.partial,
                  completed === 7 && s.perfect,
                  key === today && s.today,
                  selectedDay && s.selected,
                ]}
              >
                <Text style={s.num}>{day}</Text>
                <View style={s.markers}>
                  {completed > 0 ? <View style={[s.dot, { backgroundColor: completed === 7 ? C.green : C.cyan }]} /> : null}
                  {scheduled ? <View style={[s.dot, { backgroundColor: C.gold }]} /> : null}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
        <Row style={{ marginTop: 12, flexWrap: "wrap", justifyContent: "flex-start", gap: 12 }}>
          <Text style={T.mutedTiny}>● ACTIVITY</Text>
          <Text style={[T.mutedTiny, { color: C.gold }]}>● DEADLINE</Text>
          <Text style={[T.mutedTiny, { color: C.glow }]}>◇ SELECTED</Text>
        </Row>
        <Text style={[T.mutedTiny, { marginTop: 8 }]}>Tap a date to view its agenda. Long-press to open the full day record.</Text>
      </Panel>

      <Panel title={prettyDate(selected).toUpperCase()}>
        <Row>
          <Stat value={agenda.completedHabits.length + "/7"} label="HABITS CLEARED" color={agenda.completedHabits.length === 7 ? C.green : C.cyan} />
          <Stat value={agenda.personalTasks.length} label="ACTIVE TASKS" />
          <Stat value={agenda.dueTasks.length + agenda.goals.length + agenda.projects.length} label="DEADLINES" color={C.gold} />
        </Row>
        <View style={{ gap: 8, marginTop: 14 }}>
          <Text style={T.tag}>HABIT RECORD</Text>
          {TASKS.map((task) => {
            const done = !!data.completed?.[selected]?.[task.id];
            return (
              <Row key={task.id}>
                <Text style={[T.body, { flex: 1, color: done ? C.text : C.muted }]}>{task.title}</Text>
                <Text style={{ color: done ? C.green : C.muted, fontWeight: "900" }}>{done ? "✓" : "—"}</Text>
              </Row>
            );
          })}
        </View>
        <View style={s.agendaSection}>
          <Text style={T.tag}>PERSONAL TASKS</Text>
          {!agenda.personalTasks.length ? <Text style={[T.muted, { marginTop: 7 }]}>No personal tasks scheduled for this day.</Text> :
            agenda.personalTasks.map((task) => (
              <Row key={task.id} style={{ paddingVertical: 7 }}>
                <View style={{ flex: 1 }}>
                  <Text style={T.body}>{task.title}</Text>
                  <Text style={T.mutedTiny}>{(task.priority || "medium").toUpperCase()} PRIORITY{task.dueDate === selected ? " · DEADLINE" : ""}</Text>
                </View>
                <Text style={{ color: task.doneOn?.[selected] ? C.green : C.muted }}>{task.doneOn?.[selected] ? "DONE" : "OPEN"}</Text>
              </Row>
            ))
          }
        </View>
        {(agenda.goals.length > 0 || agenda.projects.length > 0 || agenda.dueTasks.length > 0) ? (
          <View style={s.agendaSection}>
            <Text style={T.tag}>UPCOMING DEADLINES</Text>
            {agenda.dueTasks.map((task) => <Text key={task.id} style={[T.body, { marginTop: 8 }]}>• Task: {task.title}</Text>)}
            {agenda.goals.map((goal) => <Text key={goal.id} style={[T.body, { marginTop: 8 }]}>• Goal: {goal.title}</Text>)}
            {agenda.projects.map((project) => <Text key={project.id} style={[T.body, { marginTop: 8 }]}>• Project: {project.title}</Text>)}
          </View>
        ) : null}
        <View style={s.agendaSection}>
          <Text style={T.tag}>DAILY REFLECTION</Text>
          <Text style={[agenda.journal ? T.body : T.muted, { marginTop: 7 }]}>{agenda.journal || "No reflection saved for this day."}</Text>
        </View>
        <Button label="OPEN FULL DAY RECORD" onPress={() => navigation.navigate("DayDetail", { key: selected })} style={{ marginTop: 14 }} />
      </Panel>

      <Panel title="CONSISTENCY RECORD">
        <Text style={T.body}>{stats.totalDone} Sadhana cleared · {stats.perfectDays} perfect days · {stats.bestStreak} best streak</Text>
      </Panel>
    </Screen>
  );
}

const s = StyleSheet.create({
  grid: { flexDirection: "row", flexWrap: "wrap", marginTop: 16 },
  weekday: { width: "14.2857%", textAlign: "center", color: C.muted, fontSize: 9, fontWeight: "900", paddingBottom: 10 },
  cell: { width: "14.2857%", height: 48, alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: C.bg, borderRadius: 3, backgroundColor: C.panel2 },
  partial: { backgroundColor: "#172448" },
  perfect: { backgroundColor: "#12352D" },
  today: { borderColor: C.glow },
  selected: { borderColor: C.cyan, borderWidth: 2, backgroundColor: "#21183B" },
  num: { color: C.text, fontSize: 12, fontWeight: "800" },
  markers: { flexDirection: "row", gap: 3, position: "absolute", bottom: 5 },
  dot: { width: 4, height: 4, borderRadius: 2 },
  agendaSection: { marginTop: 16, paddingTop: 13, borderTopWidth: 1, borderTopColor: C.lineSoft },
});
