import React, { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  TextInput,
  Alert,
  Platform,
  Switch,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Notifications from "expo-notifications";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

const C = {
  bg: "#07030D",
  panel: "#120D1D",
  panel2: "#1C1230",
  line: "#38264F",
  cyan: "#B45CFF",
  blue: "#7A35D6",
  text: "#F2F7FF",
  muted: "#91A4BC",
  green: "#54E0A0",
  gold: "#F4C85D",
  red: "#FF6578",
  purple: "#B49AFF",
};

const TASKS = [
  {
    id: "workout",
    title: "Physical Training",
    category: "BODY",
    minutes: 30,
    xp: 30,
    attr: "strength",
    attrXP: 3,
  },
  {
    id: "c",
    title: "C Programming",
    category: "CODE",
    minutes: 60,
    xp: 50,
    attr: "intelligence",
    attrXP: 4,
  },
  {
    id: "python",
    title: "Python Programming",
    category: "CODE",
    minutes: 60,
    xp: 50,
    attr: "intelligence",
    attrXP: 4,
  },
  {
    id: "web",
    title: "Website Development",
    category: "BUILD",
    minutes: 120,
    xp: 80,
    attr: "intelligence",
    attrXP: 5,
  },
  {
    id: "drawing",
    title: "Drawing Practice",
    category: "CRAFT",
    minutes: 30,
    xp: 25,
    attr: "creativity",
    attrXP: 3,
  },
  {
    id: "handwriting",
    title: "Handwriting Practice",
    category: "CRAFT",
    minutes: 30,
    xp: 25,
    attr: "discipline",
    attrXP: 3,
  },
  {
    id: "reading",
    title: "Book Reading",
    category: "MIND",
    minutes: 30,
    xp: 25,
    attr: "intelligence",
    attrXP: 3,
  },
];

const C_TRACK = [
  "Input/output, variables and data types",
  "Operators and simple calculations",
  "if / else decision programs",
  "switch-case menu program",
  "for, while and do-while loops",
  "Number patterns and multiplication tables",
  "Functions and function prototypes",
  "Arrays: sum, average and searching",
  "Strings and common string operations",
  "Pointers: address and dereferencing",
  "Structures and enum",
  "File handling basics",
  "Small menu-driven C project",
  "Revise core concepts and solve 3 mixed problems",
  "Debug and improve your mini project",
];

const PY_TRACK = [
  "Variables, types and input/output",
  "Operators and type conversion",
  "if / elif / else programs",
  "for and while loops",
  "Strings and slicing",
  "Lists and list methods",
  "Tuples, sets and dictionaries",
  "Functions and return values",
  "Comprehensions and useful built-ins",
  "File handling",
  "Exceptions and debugging",
  "Modules and imports",
  "Small command-line Python project",
  "Revise core concepts and solve 3 mixed problems",
  "Debug and improve your mini project",
];

const WEB_TRACK = [
  "HTML page structure and semantic elements",
  "CSS selectors, box model and typography",
  "Flexbox layout",
  "CSS Grid and responsive layout",
  "Build a responsive landing-page hero",
  "Navigation, sections and footer",
  "JavaScript DOM interactions",
  "Form validation and feedback",
  "Reusable React components",
  "Props, state and events",
  "Build a small multi-page website",
  "Polish accessibility and mobile layout",
  "Add responsive navigation",
  "Create a reusable card/list component",
  "Deploy and write a project README",
];

const DRAW = [
  "Fill a page with straight lines, curves and circles.",
  "Draw 10 basic 2D shapes; focus on clean edges.",
  "Practice cubes and cylinders using construction lines.",
  "Draw household objects using simple shapes.",
  "Practice light, medium and dark shading gradients.",
  "Draw one object from observation for 15 minutes.",
  "Repeat an exercise and compare with Day 1.",
];

const HAND = [
  "Sit upright; write lowercase a–z slowly, one line each.",
  "Practice consistent letter height and spacing.",
  "Write uppercase A–Z with steady strokes.",
  "Copy five short sentences slowly.",
  "Practice joins and common letter pairs.",
  "Copy one paragraph, keeping words evenly spaced.",
  "Rewrite your first sample and compare readability.",
];

const WORKOUT = [
  "Foundation: 2 rounds — 5 wall push-ups, 8 chair squats, 10-second plank, 1 minute easy marching.",
  "Recovery: 15-minute comfortable walk + gentle mobility.",
  "Foundation: 2 rounds — 6 incline push-ups, 8 chair squats, 8 glute bridges, 15-second plank.",
  "Recovery: 15–20-minute easy walk + shoulder, hip and ankle mobility.",
  "Foundation: 2 rounds — 8 incline push-ups, 10 chair squats, 10 glute bridges, 20-second plank.",
  "Recovery: 20-minute comfortable walk.",
  "Mobility and rest: gentle full-body mobility; assess how your body feels.",
];

const CHALLENGES = {
  c: [
    "Print your name and age",
    "Add two numbers",
    "Check even or odd",
    "Find the largest of 3 numbers",
    "Print a multiplication table",
    "Calculate factorial",
    "Check prime number",
    "Reverse a number",
    "Count digits",
    "Check palindrome number",
  ],
  python: [
    "Print a greeting using input",
    "Build a basic calculator",
    "Check even or odd",
    "Find the largest of 3 numbers",
    "Count vowels in a string",
    "Find max and min in a list",
    "Count word frequency with a dictionary",
    "Create a function-based calculator",
    "Read and write a text file",
    "Build a command-line task list",
  ],
};

const ROADMAPS = [
  {
    id: "html",
    name: "HTML foundations",
    desc: "Semantic structure, forms and accessible markup",
    group: "Web",
  },
  {
    id: "css",
    name: "CSS foundations",
    desc: "Box model, typography, Flexbox, Grid and responsive design",
    group: "Web",
  },
  {
    id: "js",
    name: "JavaScript essentials",
    desc: "DOM, events, arrays, objects and async basics",
    group: "Web",
  },
  {
    id: "react",
    name: "React foundations",
    desc: "Components, props, state, hooks and routing",
    group: "Web",
  },
  {
    id: "project",
    name: "Ship a complete website",
    desc: "Build, test, polish and deploy a responsive project",
    group: "Web",
  },
  {
    id: "c-basics",
    name: "C fundamentals",
    desc: "Control flow, functions, arrays, pointers and files",
    group: "C",
  },
  {
    id: "py-basics",
    name: "Python fundamentals",
    desc: "Data structures, functions, files and exceptions",
    group: "Python",
  },
];

const BADGES = [
  {
    id: "first",
    name: "First Blood",
    desc: "Complete your first Sadhana",
    test: (s) => s.totalDone >= 1,
    icon: "✦",
  },
  {
    id: "ten",
    name: "Tenacity",
    desc: "Complete 10 Sadhana",
    test: (s) => s.totalDone >= 10,
    icon: "◆",
  },
  {
    id: "fifty",
    name: "Relentless",
    desc: "Complete 50 Sadhana",
    test: (s) => s.totalDone >= 50,
    icon: "⬟",
  },
  {
    id: "hundred",
    name: "Centurion",
    desc: "Complete 100 Sadhana",
    test: (s) => s.totalDone >= 100,
    icon: "♛",
  },
  {
    id: "streak3",
    name: "On the Rise",
    desc: "Reach a 3-day streak",
    test: (s) => s.bestStreak >= 3,
    icon: "🔥",
  },
  {
    id: "streak7",
    name: "Unbroken",
    desc: "Reach a 7-day streak",
    test: (s) => s.bestStreak >= 7,
    icon: "⚡",
  },
  {
    id: "all",
    name: "Perfect Day",
    desc: "Clear all 7 Sadhana in one day",
    test: (s) => s.perfectDays >= 1,
    icon: "★",
  },
  {
    id: "xp1000",
    name: "Awakened",
    desc: "Earn 1,000 Tejas Points",
    test: (s) => s.xp >= 1000,
    icon: "✧",
  },
];

const todayKey = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const shiftKey = (key, offset) => {
  const d = new Date(key + "T12:00:00");
  d.setDate(d.getDate() + offset);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const dayNum = (start) =>
  Math.max(
    1,
    Math.min(
      100,
      Math.floor(
        (new Date(todayKey() + "T00:00:00") - new Date(start + "T00:00:00")) /
          86400000,
      ) + 1,
    ),
  );

const initial = () => ({
  startDate: todayKey(),
  completed: {},
  notes: {},
  attributes: {
    strength: 0,
    intelligence: 0,
    creativity: 0,
    discipline: 0,
  },
  roadmap: {},
  reminders: false,
  reminderHour: 19,
  reminderMinute: 0,
  penalties: [],
  workoutLevel: 0,
});

const rankFor = (xp) =>
  xp >= 5000
    ? "S"
    : xp >= 3000
      ? "A"
      : xp >= 1600
        ? "B"
        : xp >= 600
          ? "C"
          : xp >= 200
            ? "D"
            : "E";
const sumXP = (completed) =>
  Object.values(completed).reduce(
    (n, obj) => n + TASKS.reduce((s, t) => s + (obj[t.id] ? t.xp : 0), 0),
    0,
  );

const statsFor = (state) => {
  const entries = Object.entries(state.completed),
    totalDone = entries.reduce(
      (n, [, o]) => n + TASKS.filter((t) => o[t.id]).length,
      0,
    );

  const perfectDays = entries.filter(([, o]) =>
    TASKS.every((t) => o[t.id]),
  ).length;
  let streak = 0,
    best = 0,
    cursor = todayKey();

  while (
    state.completed[cursor] &&
    TASKS.some((t) => state.completed[cursor][t.id])
  ) {
    streak++;
    cursor = shiftKey(cursor, -1);
  }

  let run = 0;
  const keys = entries.map((x) => x[0]).sort();

  for (let i = 0; i < keys.length; i++) {
    const n = TASKS.some((t) => state.completed[keys[i]][t.id]);
    run = n ? (i && shiftKey(keys[i - 1], 1) === keys[i] ? run + 1 : 1) : 0;
    best = Math.max(best, run);
  }
  return {
    totalDone,
    perfectDays,
    streak,
    bestStreak: Math.max(best, streak),
    xp: sumXP(state.completed),
  };
};

const dayTasks = (day) =>
  TASKS.map((t) => {
    let detail =
      t.id === "c"
        ? C_TRACK[Math.min(C_TRACK.length - 1, Math.floor((day - 1) / 2))]
        : t.id === "python"
          ? PY_TRACK[Math.min(PY_TRACK.length - 1, Math.floor((day - 1) / 2))]
          : t.id === "web"
            ? WEB_TRACK[
                Math.min(WEB_TRACK.length - 1, Math.floor((day - 1) / 3))
              ]
            : t.id === "workout"
              ? WORKOUT[(day - 1) % 7]
              : t.id === "drawing"
                ? DRAW[(day - 1) % 7]
                : t.id === "handwriting"
                  ? HAND[(day - 1) % 7]
                  : "Read for 30 minutes. Record one useful idea.";
    return { ...t, detail };
  });

function Button({ label, onPress, active = false, small = false }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        s.button,
        active && s.buttonActive,
        small && {
          paddingVertical: 7,
          paddingHorizontal: 9,
        },
      ]}
    >
      <Text
        style={[
          s.buttonText,
          active && {
            color: "#06121B",
          },
          small && {
            fontSize: 9,
          },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

function Meter({ value, max = 100 }) {
  return (
    <View style={s.meter}>
      <View
        style={[
          s.meterFill,
          { width: `${Math.max(0, Math.min(100, (value / max) * 100))}%` },
        ]}
      />
    </View>
  );
}

export default function App() {
  const [data, setData] = useState(initial);
  const [loaded, setLoaded] = useState(false);
  const [tab, setTab] = useState("TODAY");
  const [note, setNote] = useState("");
  const [active, setActive] = useState(null);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [calendarMonth, setCalendarMonth] = useState(new Date());
  const [challengeType, setChallengeType] = useState("c");

  useEffect(() => {
    AsyncStorage.getItem("shadow-system-100-v2")
      .then((raw) => {
        if (raw) setData({ ...initial(), ...JSON.parse(raw) });
        setLoaded(true);
      })
      .catch(() => setLoaded(true));
  }, []);

  useEffect(() => {
    if (loaded)
      AsyncStorage.setItem("shadow-system-100-v2", JSON.stringify(data)).catch(
        () => {},
      );
  }, [data, loaded]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSeconds((v) => Math.max(0, v - 1)), 1000);
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (seconds === 0 && running) setRunning(false);
  }, [seconds, running]);

  useEffect(() => {
    setNote(data.notes[todayKey()] || "");
  }, [data.notes]);

  const day = dayNum(data.startDate);
  const tasks = useMemo(() => dayTasks(day), [day]);
  const today = todayKey();
  const done = data.completed[today] || {};
  const todayDone = tasks.filter((t) => done[t.id]).length;
  const stats = statsFor(data);
  const xp = stats.xp;
  const rank = rankFor(xp);
  const update = (fn) => setData((prev) => fn(prev));
  const toggle = (id) =>
    update((p) => {
      const o = { ...(p.completed[today] || {}) };
      if (o[id]) delete o[id];
      else {
        o[id] = true;
        const t = TASKS.find((x) => x.id === id);
        return {
          ...p,
          completed: {
            ...p.completed,
            [today]: o,
          },
          attributes: {
            ...p.attributes,
            [t.attr]: (p.attributes[t.attr] || 0) + t.attrXP,
          },
        };
      }
      return {
        ...p,
        completed: {
          ...p.completed,
          [today]: o,
        },
      };
    });
  const markPenalty = () =>
    Alert.alert(
      "Record a missed Sadhana?",
      "This is a reflection tool, not punishment. Missed work never means you should skip rest or overtrain.",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Record missed day",
          onPress: () =>
            update((p) => ({
              ...p,
              penalties: [
                ...p.penalties,
                { date: today, reason: "Missed or incomplete day" },
              ],
            })),
        },
      ],
    );

  const startTimer = (t) => {
    setActive(t);
    setSeconds(t.minutes * 60);
    setRunning(true);
  };
  const fmt = (v) =>
    `${String(Math.floor(v / 60)).padStart(2, "0")}:${String(v % 60).padStart(2, "0")}`;
  const saveNote = () => {
    update((p) => ({ ...p, notes: { ...p.notes, [today]: note } }));
    Alert.alert(
      "Warrior's Chronicle saved",
      "Your reflection has been stored on this device.",
    );
  };
  const scheduleReminder = async (enabled) => {
    try {
      if (enabled) {
        const { status } = await Notifications.requestPermissionsAsync();
        if (status !== "granted") {
          Alert.alert(
            "Permission needed",
            "Allow notifications in your phone settings to enable reminders.",
          );
          return;
        }
        await Notifications.cancelAllScheduledNotificationsAsync();
        await Notifications.scheduleNotificationAsync({
          content: {
            title: "VAJRA · DAILY SADHANA",
            body: "Your Sadhana awaits. Begin with one small step.",
            sound: true,
          },
          trigger: {
            type: Notifications.SchedulableTriggerInputTypes.DAILY,
            hour: data.reminderHour,
            minute: data.reminderMinute,
          },
        });
      } else await Notifications.cancelAllScheduledNotificationsAsync();
      update((p) => ({ ...p, reminders: enabled }));
    } catch (e) {
      Alert.alert(
        "Notification setup",
        "Run `npx expo install expo-notifications` and rebuild/restart the app.",
      );
    }
  };
  const reset = () =>
    Alert.alert(
      "Reset the system?",
      "This permanently clears local progress, stats and notes.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: () => {
            setData(initial());
            setActive(null);
          },
        },
      ],
    );
  if (!loaded)
    return (
      <SafeAreaView style={s.safe}>
        <Text style={s.loading}>INITIALISING SYSTEM...</Text>
      </SafeAreaView>
    );
  const nav = ["TODAY", "CALENDAR", "ROADMAP", "STATS", "BADGES", "PROFILE"];
  const monthYear = calendarMonth.toLocaleString("en-US", {
    month: "long",
    year: "numeric",
  });
  const monthStart = new Date(
      calendarMonth.getFullYear(),
      calendarMonth.getMonth(),
      1,
    ),
    offset = monthStart.getDay(),
    daysInMonth = new Date(
      calendarMonth.getFullYear(),
      calendarMonth.getMonth() + 1,
      0,
    ).getDate();
  const calendarCells = Array.from({ length: offset + daysInMonth }, (_, i) =>
    i < offset ? null : i - offset + 1,
  );
  const completedRoadmaps = ROADMAPS.filter((r) => data.roadmap[r.id]).length;
  const attrLabels = [
    ["strength", "STRENGTH"],
    ["intelligence", "INTELLIGENCE"],
    ["creativity", "CREATIVITY"],
    ["discipline", "DISCIPLINE"],
  ];
  return (
    <SafeAreaView style={s.safe} edges={["top", "left", "right"]}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg} />
      <ScrollView contentContainerStyle={s.container}>
        <View style={s.header}>
          <View>
            <Text style={s.eyebrow}>THE AWAKENING PROTOCOL</Text>
            <Text style={s.brand}>VAJRA</Text>
          </View>
          <View style={s.rankBox}>
            <Text style={s.mutedTiny}>VAJRA RANK</Text>
            <Text style={s.rank}>{rank}</Text>
          </View>
        </View>
        <View style={s.hero}>
          <View style={s.rowBetween}>
            <Text style={s.tag}>100-DAY SADHANA</Text>
            <Text style={s.gold}>DAY {day} / 100</Text>
          </View>
          <Text style={s.heroTitle}>
            Become stronger.{"\n"}One day at a time.
          </Text>
          <Text style={s.muted}>
            No shortcuts. Keep the promises you make to yourself.
          </Text>
          <Meter value={day} max={100} />
          <View style={s.rowBetween}>
            <Text style={s.mutedTiny}>JOURNEY TIMELINE</Text>
            <Text style={s.cyan}>{day}%</Text>
          </View>
          <View style={s.statRow}>
            <Stat value={todayDone + "/7"} label="SADHANA CLEARED" />
            <Stat value={xp} label="TEJAS POINTS" />
            <Stat value={stats.streak} label="CURRENT STREAK" />
          </View>
        </View>
        <View style={s.nav}>
          {nav.map((n) => (
            <TouchableOpacity
              key={n}
              onPress={() => setTab(n)}
              style={[s.navItem, tab === n && s.navSelected]}
            >
              <Text style={[s.navText, tab === n && { color: C.cyan }]}>
                {n}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {tab === "TODAY" && (
          <>
            <View style={s.rowBetween}>
              <Text style={s.heading}>Sadhana</Text>
              <Text style={s.mutedTiny}>COMPLETE · EARN TEJAS</Text>
            </View>
            {tasks.map((t, i) => (
              <View key={t.id} style={[s.card, done[t.id] && s.cardDone]}>
                <View style={s.rowBetween}>
                  <View style={{ flex: 1 }}>
                    <Text style={s.tag}>
                      {t.category} · {String(i + 1).padStart(2, "0")}
                    </Text>
                    <Text style={s.taskTitle}>{t.title}</Text>
                  </View>
                  <Text style={s.gold}>+{t.xp} TEJAS</Text>
                </View>
                <Text style={s.detail}>{t.detail}</Text>
                <View style={[s.rowBetween, { marginTop: 12 }]}>
                  <Text style={s.mutedTiny}>
                    {t.minutes} MIN · +{t.attrXP} {t.attr.toUpperCase()}
                  </Text>
                  <View style={s.inline}>
                    <Button small label="FOCUS" onPress={() => startTimer(t)} />
                    <Button
                      small
                      active={!!done[t.id]}
                      label={done[t.id] ? "CLEARED" : "COMPLETE"}
                      onPress={() => toggle(t.id)}
                    />
                  </View>
                </View>
              </View>
            ))}
            <View style={s.card}>
              <Text style={s.heading}>Warrior's Chronicle</Text>
              <Text style={s.detail}>What did you learn or improve today?</Text>
              <TextInput
                value={note}
                onChangeText={setNote}
                multiline
                placeholder="Write one honest reflection..."
                placeholderTextColor={C.muted}
                style={s.input}
              />
              <Button label="SAVE REFLECTION" active onPress={saveNote} />
            </View>
            <View style={s.card}>
              <Text style={s.heading}>Missed a Sadhana?</Text>
              <Text style={s.detail}>
                Record it honestly, identify the obstacle, then resume. No Tejas
                deductions, shame loops or punishment workouts.
              </Text>
              <Button label="RECORD MISSED DAY" onPress={markPenalty} />
            </View>
          </>
        )}

        {tab === "CALENDAR" && (
          <View style={s.card}>
            <View style={s.rowBetween}>
              <Button
                small
                label="‹"
                onPress={() =>
                  setCalendarMonth(
                    new Date(
                      calendarMonth.getFullYear(),
                      calendarMonth.getMonth() - 1,
                      1,
                    ),
                  )
                }
              />
              <Text style={s.heading}>{monthYear}</Text>
              <Button
                small
                label="›"
                onPress={() =>
                  setCalendarMonth(
                    new Date(
                      calendarMonth.getFullYear(),
                      calendarMonth.getMonth() + 1,
                      1,
                    ),
                  )
                }
              />
            </View>
            <View style={s.calendarGrid}>
              {["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"].map((x) => (
                <Text key={x} style={s.weekday}>
                  {x}
                </Text>
              ))}
              {calendarCells.map((d, i) => {
                if (!d) return <View key={"e" + i} style={s.dayCell} />;
                const key = `${calendarMonth.getFullYear()}-${String(calendarMonth.getMonth() + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`,
                  n = TASKS.filter((t) => data.completed[key]?.[t.id]).length;
                return (
                  <View
                    key={key}
                    style={[
                      s.dayCell,
                      n === 7 && s.dayPerfect,
                      n > 0 && n < 7 && s.dayPartial,
                    ]}
                  >
                    <Text style={s.dayNum}>{d}</Text>
                    {n > 0 && <Text style={s.dayCount}>{n}/7</Text>}
                  </View>
                );
              })}
            </View>
            <Text style={s.detail}>
              Green = all 7 Sadhana cleared. Blue = at least one Sadhana
              completed. Empty = no recorded completion.
            </Text>
            <Text style={[s.heading, { marginTop: 18 }]}>
              Consistency record
            </Text>
            <Text style={s.body}>
              {stats.totalDone} Sadhana cleared · {stats.perfectDays} perfect
              days · {stats.bestStreak} best streak
            </Text>
          </View>
        )}

        {tab === "ROADMAP" && (
          <>
            <View style={s.card}>
              <Text style={s.heading}>Coding challenge board</Text>
              <Text style={s.detail}>
                Pick one challenge and solve it inside your coding hour. Write
                the solution yourself.
              </Text>
              <View style={s.inline}>
                <Button
                  small
                  active={challengeType === "c"}
                  label="C"
                  onPress={() => setChallengeType("c")}
                />
                <Button
                  small
                  active={challengeType === "python"}
                  label="PYTHON"
                  onPress={() => setChallengeType("python")}
                />
              </View>
              {CHALLENGES[challengeType].map((x, i) => (
                <View key={x} style={s.roadRow}>
                  <Text style={s.challengeIndex}>
                    {String(i + 1).padStart(2, "0")}
                  </Text>
                  <Text style={s.body}>{x}</Text>
                </View>
              ))}
            </View>
            <View style={s.card}>
              <Text style={s.heading}>Website development roadmap</Text>
              <Text style={s.detail}>
                Tick off skills as you can demonstrate them without following a
                tutorial line by line.
              </Text>
              {ROADMAPS.map((r) => (
                <TouchableOpacity
                  key={r.id}
                  onPress={() =>
                    update((p) => ({
                      ...p,
                      roadmap: { ...p.roadmap, [r.id]: !p.roadmap[r.id] },
                    }))
                  }
                  style={s.roadRow}
                >
                  <View style={{ flex: 1 }}>
                    <Text style={s.taskTitle}>{r.name}</Text>
                    <Text style={s.detail}>{r.desc}</Text>
                  </View>
                  <Text
                    style={[
                      s.roadCheck,
                      data.roadmap[r.id] && { color: C.green },
                    ]}
                  >
                    {data.roadmap[r.id] ? "✓" : "○"}
                  </Text>
                </TouchableOpacity>
              ))}
              <Meter value={completedRoadmaps} max={ROADMAPS.length} />
              <Text style={s.mutedTiny}>
                {completedRoadmaps}/{ROADMAPS.length} milestones completed
              </Text>
            </View>
          </>
        )}

        {tab === "STATS" && (
          <>
            <View style={s.card}>
              <Text style={s.heading}>Vajra statistics</Text>
              <View style={s.statRow}>
                <Stat value={stats.totalDone} label="SADHANA" />
                <Stat value={stats.perfectDays} label="PERFECT DAYS" />
                <Stat value={stats.bestStreak} label="BEST STREAK" />
              </View>
              <View style={s.statRow}>
                <Stat value={xp} label="TEJAS POINTS" />
                <Stat value={stats.streak} label="CURRENT STREAK" />
                <Stat value={100 - day} label="DAYS LEFT" />
              </View>
            </View>
            <View style={s.card}>
              <Text style={s.heading}>Attributes</Text>
              <Text style={s.detail}>
                Attributes grow when you complete the related Sadhana.
              </Text>
              {attrLabels.map(([key, label]) => (
                <View key={key} style={{ marginTop: 15 }}>
                  <View style={s.rowBetween}>
                    <Text style={s.body}>{label}</Text>
                    <Text style={s.cyan}>{data.attributes[key] || 0} pts</Text>
                  </View>
                  <Meter value={data.attributes[key] || 0} max={300} />
                </View>
              ))}
            </View>
            <View style={s.card}>
              <Text style={s.heading}>Sadhana completion by category</Text>
              {TASKS.map((t) => {
                const n = Object.values(data.completed).filter(
                  (o) => o[t.id],
                ).length;
                return (
                  <View key={t.id} style={{ marginTop: 12 }}>
                    <View style={s.rowBetween}>
                      <Text style={s.body}>{t.title}</Text>
                      <Text style={s.mutedTiny}>{n} clears</Text>
                    </View>
                    <Meter value={n} max={100} />
                  </View>
                );
              })}
            </View>
            <View style={s.card}>
              <Text style={s.heading}>Missed-day log</Text>
              <Text style={s.detail}>
                {data.penalties.length === 0
                  ? "No missed days recorded. Keep it honest, not perfect."
                  : `${data.penalties.length} missed-day record(s). Resume with today's Sadhana.`}
              </Text>
            </View>
          </>
        )}

        {tab === "BADGES" && (
          <View style={s.card}>
            <Text style={s.heading}>Achievement archive</Text>
            <Text style={s.detail}>
              Milestones are earned through completed work, not purchased or
              assigned.
            </Text>
            {BADGES.map((b) => {
              const unlocked = b.test(stats);
              return (
                <View
                  key={b.id}
                  style={[s.roadRow, { opacity: unlocked ? 1 : 0.42 }]}
                >
                  <Text
                    style={{
                      fontSize: 24,
                      color: unlocked ? C.gold : C.muted,
                      width: 34,
                    }}
                  >
                    {unlocked ? b.icon : "◇"}
                  </Text>
                  <View style={{ flex: 1 }}>
                    <Text style={s.taskTitle}>{b.name}</Text>
                    <Text style={s.detail}>{b.desc}</Text>
                  </View>
                  <Text style={[s.roadCheck, unlocked && { color: C.gold }]}>
                    {unlocked ? "UNLOCKED" : "LOCKED"}
                  </Text>
                </View>
              );
            })}
          </View>
        )}

        {tab === "PROFILE" && (
          <>
            <View style={s.card}>
              <Text style={s.heading}>System settings</Text>
              <Text style={s.detail}>Daily reminder notification</Text>
              <View style={[s.rowBetween, { marginTop: 12 }]}>
                <Text style={s.body}>Enable daily reminder</Text>
                <Switch
                  value={data.reminders}
                  onValueChange={scheduleReminder}
                  trackColor={{ false: C.line, true: "#17688A" }}
                  thumbColor={data.reminders ? C.cyan : "#CBD5E1"}
                />
              </View>
              <Text style={s.detail}>
                Reminder time: {String(data.reminderHour).padStart(2, "0")}:
                {String(data.reminderMinute).padStart(2, "0")} (device local
                time).
              </Text>
              <View style={[s.inline, { marginTop: 10 }]}>
                <Button
                  small
                  label="− 1 HOUR"
                  onPress={() =>
                    update((p) => ({
                      ...p,
                      reminderHour: (p.reminderHour + 23) % 24,
                    }))
                  }
                />
                <Button
                  small
                  label="+ 1 HOUR"
                  onPress={() =>
                    update((p) => ({
                      ...p,
                      reminderHour: (p.reminderHour + 1) % 24,
                    }))
                  }
                />
              </View>
            </View>
            <View style={s.card}>
              <Text style={s.heading}>Ascension · Ascension path</Text>
              <Text style={s.detail}>
                Beginner level. Progress only when the current routine feels
                controlled and pain-free for several sessions.
              </Text>
              <View style={s.rowBetween}>
                <Text style={s.body}>Foundation · Ascension stage</Text>
                <Text style={s.cyan}>LEVEL {data.workoutLevel + 1} / 5</Text>
              </View>
              <Meter value={data.workoutLevel + 1} max={5} />
              <Text style={s.detail}>
                Suggested progression: wall push-ups → high incline → low
                incline → knee push-ups → standard push-ups; chair squats →
                bodyweight squats; gradually extend plank holds. Keep recovery
                days. Only advance after several controlled, pain-free sessions.
              </Text>
              <Button
                label={
                  data.workoutLevel >= 4
                    ? "MAX LEVEL REACHED"
                    : "I AM READY · ADVANCE LEVEL"
                }
                active={data.workoutLevel >= 4}
                onPress={() => {
                  if (data.workoutLevel >= 4) {
                    Alert.alert(
                      "Maximum level",
                      "You have reached the final beginner progression stage.",
                    );
                    return;
                  }
                  Alert.alert(
                    "Advance workout stage?",
                    "Only advance if your current movements feel controlled and pain-free.",
                    [
                      { text: "Not yet", style: "cancel" },
                      {
                        text: "Advance",
                        onPress: () =>
                          update((p) => ({
                            ...p,
                            workoutLevel: Math.min(4, p.workoutLevel + 1),
                          })),
                      },
                    ],
                  );
                }}
              />
            </View>
            <View style={s.card}>
              <Text style={s.heading}>100-day protocol</Text>
              <Text style={s.body}>Started: {data.startDate}</Text>
              <Text style={s.body}>Vajra Rank: {rank}</Text>
              <Text style={s.body}>Tejas Points: {xp}</Text>
              <Button label="RESET ALL PROGRESS" onPress={reset} />
            </View>
          </>
        )}

        <Text style={s.footer}>VAJRA ACTIVE · DISCIPLINE OVER MOTIVATION</Text>
      </ScrollView>
      {active && (
        <View style={s.overlay}>
          <View style={s.modal}>
            <Text style={s.tag}>FOCUS SESSION</Text>
            <Text style={s.taskTitle}>{active.title}</Text>
            <Text style={s.timer}>{fmt(seconds)}</Text>
            <Text style={s.detail}>
              One task. Full attention. Begin again when the timer ends.
            </Text>
            <View style={s.inline}>
              <Button
                label={running ? "PAUSE" : "RESUME"}
                active
                onPress={() => setRunning((v) => !v)}
              />
              <Button
                label="CLOSE"
                onPress={() => {
                  setRunning(false);
                  setActive(null);
                }}
              />
            </View>
            {seconds === 0 && (
              <Text style={s.cyan}>
                SESSION COMPLETE · CLEAR THE SADHANA WHEN FINISHED
              </Text>
            )}
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}
function Stat({ value, label }) {
  return (
    <View style={s.stat}>
      <Text style={s.statValue}>{value}</Text>
      <Text style={s.statLabel}>{label}</Text>
    </View>
  );
}
const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.bg },
  container: {
    padding: 16,
    paddingBottom: 40,
    maxWidth: 760,
    width: "100%",
    alignSelf: "center",
  },
  loading: {
    color: C.cyan,
    textAlign: "center",
    marginTop: 100,
    fontWeight: "900",
    letterSpacing: 3,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
  },
  eyebrow: { color: C.cyan, fontSize: 9, fontWeight: "900", letterSpacing: 2 },
  brand: {
    color: C.text,
    fontSize: 23,
    fontWeight: "900",
    letterSpacing: 1.3,
    marginTop: 4,
  },
  rankBox: {
    borderWidth: 1,
    borderColor: C.cyan,
    borderRadius: 10,
    paddingHorizontal: 13,
    paddingVertical: 6,
    alignItems: "center",
    backgroundColor: "#102437",
  },
  rank: { color: C.cyan, fontSize: 25, fontWeight: "900" },
  mutedTiny: {
    color: C.muted,
    fontSize: 9,
    letterSpacing: 1,
    fontWeight: "700",
  },
  hero: {
    backgroundColor: C.panel,
    borderWidth: 1,
    borderColor: "#1D3B55",
    borderRadius: 17,
    padding: 17,
    marginBottom: 16,
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  inline: { flexDirection: "row", alignItems: "center", gap: 7 },
  tag: { color: C.cyan, fontSize: 9, fontWeight: "900", letterSpacing: 1.5 },
  gold: { color: C.gold, fontSize: 10, fontWeight: "900" },
  heroTitle: {
    color: C.text,
    fontSize: 28,
    fontWeight: "900",
    lineHeight: 34,
    marginTop: 15,
    marginBottom: 5,
  },
  muted: { color: C.muted, fontSize: 11, lineHeight: 17 },
  cyan: { color: C.cyan, fontSize: 11, fontWeight: "900" },
  meter: {
    height: 7,
    backgroundColor: "#26374D",
    borderRadius: 9,
    overflow: "hidden",
    marginTop: 12,
    marginBottom: 7,
  },
  meterFill: { height: 7, backgroundColor: C.cyan, borderRadius: 9 },
  statRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 15,
  },
  stat: { alignItems: "center", flex: 1 },
  statValue: { color: C.text, fontSize: 19, fontWeight: "900" },
  statLabel: {
    color: C.muted,
    fontSize: 8,
    letterSpacing: 0.7,
    marginTop: 3,
    textAlign: "center",
  },
  nav: {
    flexDirection: "row",
    backgroundColor: C.panel,
    borderRadius: 10,
    padding: 4,
    marginBottom: 18,
  },
  navItem: {
    flex: 1,
    paddingVertical: 11,
    alignItems: "center",
    borderRadius: 7,
  },
  navSelected: { backgroundColor: "#17354B" },
  navText: {
    color: C.muted,
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 0.4,
  },
  heading: { color: C.text, fontSize: 18, fontWeight: "900", marginBottom: 8 },
  card: {
    backgroundColor: C.panel,
    borderWidth: 1,
    borderColor: C.line,
    borderRadius: 13,
    padding: 14,
    marginBottom: 11,
  },
  cardDone: { borderColor: "#286B50", backgroundColor: "#10251F" },
  taskTitle: { color: C.text, fontSize: 14, fontWeight: "800", marginTop: 5 },
  detail: { color: C.muted, fontSize: 10, lineHeight: 16, marginTop: 7 },
  button: {
    borderWidth: 1,
    borderColor: C.cyan,
    borderRadius: 7,
    paddingHorizontal: 12,
    paddingVertical: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonActive: { backgroundColor: C.cyan },
  buttonText: {
    color: C.cyan,
    fontSize: 9,
    fontWeight: "900",
    letterSpacing: 0.4,
  },
  input: {
    minHeight: 80,
    backgroundColor: "#0A1220",
    borderColor: C.line,
    borderWidth: 1,
    borderRadius: 8,
    color: C.text,
    padding: 10,
    textAlignVertical: "top",
    marginVertical: 10,
    fontSize: 12,
  },
  body: { color: C.text, fontSize: 11, lineHeight: 17 },
  calendarGrid: { flexDirection: "row", flexWrap: "wrap", marginTop: 18 },
  weekday: {
    width: "14.2857%",
    textAlign: "center",
    color: C.muted,
    fontSize: 8,
    fontWeight: "900",
    paddingBottom: 10,
  },
  dayCell: {
    width: "14.2857%",
    height: 47,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: C.bg,
    borderRadius: 6,
    backgroundColor: "#172235",
  },
  dayPerfect: { backgroundColor: "#145A43" },
  dayPartial: { backgroundColor: "#16466A" },
  dayNum: { color: C.text, fontSize: 11, fontWeight: "800" },
  dayCount: { color: "#D6F4FF", fontSize: 7, marginTop: 2 },
  roadRow: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: C.line,
    paddingVertical: 11,
    gap: 10,
  },
  roadCheck: { color: C.muted, fontSize: 22, fontWeight: "900" },
  challengeIndex: { color: C.cyan, fontSize: 10, fontWeight: "900", width: 23 },
  footer: {
    color: "#50627A",
    fontSize: 8,
    letterSpacing: 1,
    textAlign: "center",
    marginTop: 18,
  },
  overlay: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,.84)",
    justifyContent: "center",
    padding: 18,
  },
  modal: {
    backgroundColor: C.panel,
    borderWidth: 1,
    borderColor: C.cyan,
    borderRadius: 17,
    padding: 22,
    alignItems: "center",
  },
  timer: {
    color: C.cyan,
    fontSize: 58,
    fontWeight: "900",
    marginVertical: 18,
    fontVariant: ["tabular-nums"],
  },
});
