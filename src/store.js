import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { Alert, AppState, Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Notifications from "expo-notifications";
import { TASKS } from "./data/content";
import { dayNum, dayTasks, levelFor, newId, rankFor, statsFor, todayKey, todoVisible } from "./utils";

const KEY = "shadow-system-100-v2"; // same key as before: existing progress is kept

const initial = () => ({
  startDate: todayKey(),
  completed: {},
  notes: {},
  attributes: { strength: 0, intelligence: 0, creativity: 0, discipline: 0 },
  roadmap: {},
  reminders: false,
  reminderHour: 19,
  reminderMinute: 0,
  penalties: [],
  workoutLevel: 0,
  playerName: "",
  accepted: false,
  todos: [],
});

async function scheduleDaily(hour, minute) {
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("default", {
      name: "Daily quest",
      importance: Notifications.AndroidImportance.HIGH,
    });
  }
  await Notifications.cancelAllScheduledNotificationsAsync();
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "[ SYSTEM ] DAILY QUEST",
      body: "Your Sadhana awaits. Begin with one small step.",
      sound: true,
    },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour, minute },
  });
}

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

export function AppProvider({ children }) {
  const [data, setData] = useState(initial);
  const [loaded, setLoaded] = useState(false);
  const [today, setToday] = useState(todayKey());

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => {
        if (raw) setData({ ...initial(), ...JSON.parse(raw) });
      })
      .catch(() => {})
      .finally(() => setLoaded(true));
  }, []);

  useEffect(() => {
    if (loaded) AsyncStorage.setItem(KEY, JSON.stringify(data)).catch(() => {});
  }, [data, loaded]);

  // Roll over to the new day when the app returns to the foreground.
  useEffect(() => {
    const sub = AppState.addEventListener("change", (st) => {
      if (st === "active") setToday(todayKey());
    });
    return () => sub.remove();
  }, []);

  const day = dayNum(data.startDate, today);
  const tasks = useMemo(() => dayTasks(day, data.workoutLevel), [day, data.workoutLevel]);
  const done = data.completed[today] || {};
  const stats = useMemo(() => statsFor(data, today), [data, today]);
  const rank = rankFor(stats.xp);
  const level = levelFor(stats.xp);

  const toggleTask = useCallback(
    (id) =>
      setData((p) => {
        const t = TASKS.find((x) => x.id === id);
        const o = { ...(p.completed[today] || {}) };
        const was = !!o[id];
        if (was) delete o[id];
        else o[id] = true;
        const cur = p.attributes[t.attr] || 0;
        return {
          ...p,
          completed: { ...p.completed, [today]: o },
          attributes: { ...p.attributes, [t.attr]: Math.max(0, cur + (was ? -t.attrXP : t.attrXP)) },
        };
      }),
    [today],
  );

  const saveNote = useCallback((text) => setData((p) => ({ ...p, notes: { ...p.notes, [today]: text } })), [today]);

  const recordMissed = useCallback(
    () =>
      setData((p) =>
        p.penalties.some((x) => x.date === today)
          ? p
          : { ...p, penalties: [...p.penalties, { date: today, reason: "Missed or incomplete day" }] },
      ),
    [today],
  );

  const toggleRoadmap = (id) => setData((p) => ({ ...p, roadmap: { ...p.roadmap, [id]: !p.roadmap[id] } }));
  const changeWorkoutLevel = (delta) =>
    setData((p) => ({ ...p, workoutLevel: Math.max(0, Math.min(4, p.workoutLevel + delta)) }));

  // Starting the challenge: Day 1 begins now, unless you already have progress saved.
  const acceptChallenge = (name) =>
    setData((p) => ({
      ...p,
      playerName: name.trim(),
      accepted: true,
      startDate: Object.keys(p.completed).length ? p.startDate : todayKey(),
    }));

  // ----- your own quests -----
  const todosToday = useMemo(
    () => data.todos.filter((t) => todoVisible(t, today)).map((t) => ({ ...t, done: !!t.doneOn[today] })),
    [data.todos, today],
  );
  const addTodo = (title, repeat) => {
    const clean = title.trim();
    if (!clean) return false;
    setData((p) => ({ ...p, todos: [...p.todos, { id: newId(), title: clean, repeat: !!repeat, date: today, doneOn: {} }] }));
    return true;
  };
  const toggleTodo = (id) =>
    setData((p) => {
      const t0 = p.todos.find((t) => t.id === id);
      if (!t0) return p;
      const was = !!t0.doneOn[today];
      const todos = p.todos.map((t) => {
        if (t.id !== id) return t;
        const doneOn = { ...t.doneOn };
        if (was) delete doneOn[today];
        else doneOn[today] = true;
        return { ...t, doneOn };
      });
      const cur = p.attributes.discipline || 0;
      return { ...p, todos, attributes: { ...p.attributes, discipline: Math.max(0, cur + (was ? -1 : 1)) } };
    });
  const deleteTodo = (id) => setData((p) => ({ ...p, todos: p.todos.filter((t) => t.id !== id) }));

  const setReminders = async (enabled) => {
    try {
      if (enabled) {
        const { status } = await Notifications.requestPermissionsAsync();
        if (status !== "granted") {
          Alert.alert("Permission needed", "Allow notifications in your phone settings to enable reminders.");
          return;
        }
        await scheduleDaily(data.reminderHour, data.reminderMinute);
      } else {
        await Notifications.cancelAllScheduledNotificationsAsync();
      }
      setData((p) => ({ ...p, reminders: enabled }));
    } catch (e) {
      Alert.alert("Notification setup", "Run `npx expo install expo-notifications` and rebuild/restart the app.");
    }
  };

  const setReminderHour = async (hour) => {
    setData((p) => ({ ...p, reminderHour: hour }));
    if (data.reminders) {
      try { await scheduleDaily(hour, data.reminderMinute); } catch (e) {}
    }
  };

  const resetAll = async () => {
    try { await Notifications.cancelAllScheduledNotificationsAsync(); } catch (e) {}
    setData(initial());
  };

  const value = {
    data, loaded, today, day, tasks, done, stats, rank, level,
    toggleTask, saveNote, recordMissed, toggleRoadmap, changeWorkoutLevel,
    acceptChallenge, todosToday, addTodo, toggleTodo, deleteTodo,
    setReminders, setReminderHour, resetAll,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
