import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { Alert, AppState, Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Notifications from "expo-notifications";
import { TASKS } from "./data/content";
import { MISSIONS } from "./data/missions";
import { SKILL_TREES } from "./data/progression";
import { getMissions, getMissionProgress, missionClaimKey } from "./utils/missions";
import { dayNum, dayTasks, levelFor, newId, rankFor, statsFor, todayKey, todoVisible } from "./utils";

const KEY = "shadow-system-100-v2"; // Preserve the existing save key during migration.
const STORAGE_SCHEMA_VERSION = 9;

const initial = () => ({
  startDate: todayKey(),
  completed: {},
  notes: {},
  noteEntries: [],
  financeTransactions: [],
  financeBudgets: {},
  attributes: { STR: 0, INT: 0, VIT: 0, DEX: 0, WIS: 0, CHA: 0, DISC: 0 },
  legacyCreativity: 0,
  schemaVersion: STORAGE_SCHEMA_VERSION,
  bonusXP: 0,
  missionClaims: {},
  unlockedSkills: {},
  creativeProgress: 0,
  goals: [],
  projects: [],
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

// Upgrade old saves in place without losing quests, notes, roadmaps or history.
function migrateStoredData(raw) {
  const base = initial();
  const source = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
  const oldAttributes = source.attributes && typeof source.attributes === "object" && !Array.isArray(source.attributes)
    ? source.attributes
    : {};
  const migrated = Number(source.schemaVersion) >= STORAGE_SCHEMA_VERSION;
  const isRecord = (value) => !!value && typeof value === "object" && !Array.isArray(value);
  const safeObject = (value) => isRecord(value) ? value : {};
  const safeArray = (value) => Array.isArray(value) ? value : [];
  const validDate = (value) => {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const date = new Date(value + "T12:00:00");
    return !Number.isNaN(date.getTime()) && date.getFullYear() === Number(value.slice(0, 4)) && date.getMonth() + 1 === Number(value.slice(5, 7)) && date.getDate() === Number(value.slice(8, 10));
  };
  const finiteScore = (value) => Number.isFinite(Number(value)) ? Math.max(0, Number(value)) : 0;

  const todos = safeArray(source.todos)
    .filter((todo) => isRecord(todo) && typeof todo.id === "string" && typeof todo.title === "string")
    .map((todo) => ({
      ...todo,
      priority: ["low", "medium", "high"].includes(todo.priority) ? todo.priority : "medium",
      dueDate: validDate(todo.dueDate) ? todo.dueDate : "",
      repeatMode: ["none", "daily", "weekly"].includes(todo.repeatMode)
        ? todo.repeatMode
        : (todo.repeat ? "daily" : "none"),
      doneOn: safeObject(todo.doneOn),
      date: validDate(todo.date) ? todo.date : todayKey(),
    }));

  return {
    ...base,
    ...source,
    startDate: validDate(source.startDate) ? source.startDate : base.startDate,
    completed: Object.fromEntries(Object.entries(safeObject(source.completed)).filter(([key, value]) => validDate(key) && isRecord(value))),
    notes: safeObject(source.notes),
    noteEntries: safeArray(source.noteEntries)
      .filter((entry) => isRecord(entry) && typeof entry.id === "string" && typeof entry.content === "string")
      .map((entry) => ({
        ...entry,
        category: ["general", "learning", "ideas"].includes(entry.category) ? entry.category : "general",
        title: typeof entry.title === "string" ? entry.title : "",
        createdAt: validDate(entry.createdAt) ? entry.createdAt : todayKey(),
        updatedAt: validDate(entry.updatedAt) ? entry.updatedAt : (validDate(entry.createdAt) ? entry.createdAt : todayKey()),
      })),
    financeTransactions: safeArray(source.financeTransactions)
      .filter((item) => isRecord(item) && typeof item.id === "string" && ["income", "expense"].includes(item.type) && Number.isFinite(Number(item.amount)) && Number(item.amount) > 0)
      .map((item) => ({
        ...item,
        amount: Number(item.amount),
        category: typeof item.category === "string" && item.category.trim() ? item.category.trim() : "Other",
        date: validDate(item.date) ? item.date : todayKey(),
        note: typeof item.note === "string" ? item.note : "",
      })),
    financeBudgets: safeObject(source.financeBudgets),
    attributes: Object.fromEntries(Object.keys(base.attributes).map((key) => {
      const legacyValue = key === "STR" ? oldAttributes.strength
        : key === "INT" ? oldAttributes.intelligence
        : key === "DISC" ? oldAttributes.discipline
        : undefined;
      return [key, finiteScore(migrated ? oldAttributes[key] : (oldAttributes[key] ?? legacyValue ?? base.attributes[key]))];
    })),
    legacyCreativity: finiteScore(source.legacyCreativity ?? oldAttributes.creativity ?? 0),
    creativeProgress: finiteScore(source.creativeProgress),
    bonusXP: finiteScore(source.bonusXP),
    todos,
    goals: safeArray(source.goals).filter((goal) => isRecord(goal) && typeof goal.id === "string" && typeof goal.title === "string"),
    projects: safeArray(source.projects)
      .filter((project) => isRecord(project) && typeof project.id === "string" && typeof project.title === "string")
      .map((project) => ({ ...project, tasks: safeArray(project.tasks).filter((task) => isRecord(task) && typeof task.id === "string" && typeof task.title === "string") })),
    roadmap: safeObject(source.roadmap),
    missionClaims: safeObject(source.missionClaims),
    unlockedSkills: safeObject(source.unlockedSkills),
    penalties: safeArray(source.penalties).filter((item) => isRecord(item) && validDate(item.date)),
    workoutLevel: Math.max(0, Math.min(4, Number.isFinite(Number(source.workoutLevel)) ? Math.floor(Number(source.workoutLevel)) : 0)),
    playerName: typeof source.playerName === "string" ? source.playerName.slice(0, 32) : "",
    reminderHour: Math.max(0, Math.min(23, Number.isFinite(Number(source.reminderHour)) ? Math.floor(Number(source.reminderHour)) : 19)),
    reminderMinute: Math.max(0, Math.min(59, Number.isFinite(Number(source.reminderMinute)) ? Math.floor(Number(source.reminderMinute)) : 0)),
    reminders: source.reminders === true,
    schemaVersion: STORAGE_SCHEMA_VERSION,
  };
}

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

export function AppProvider({ children }) {
  const [data, setData] = useState(initial);
  const [loaded, setLoaded] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [today, setToday] = useState(todayKey());

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => {
        if (raw) setData(migrateStoredData(JSON.parse(raw)));
      })
      .catch(() => {
        // Never persist the blank initial state over a save that could not be read.
        setLoadError(true);
        Alert.alert("Save could not be loaded", "ASCEND could not read its local save. To protect your progress, automatic saving has been paused. Close the app and try again.");
      })
      .finally(() => setLoaded(true));
  }, []);

  useEffect(() => {
    if (loaded && !loadError) AsyncStorage.setItem(KEY, JSON.stringify(data)).catch(() => {
      Alert.alert("Save failed", "ASCEND could not write your latest changes to device storage. Check available storage and keep an external backup.");
    });
  }, [data, loaded, loadError]);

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
  const missions = useMemo(() => getMissions(data, today), [data, today]);

  const toggleTask = useCallback(
    (id) =>
      setData((p) => {
        const t = TASKS.find((x) => x.id === id);
        const o = { ...(p.completed[today] || {}) };
        const was = !!o[id];
        if (was) delete o[id];
        else o[id] = true;
        const cur = p.attributes[t.attr] || 0;
        const isCreative = t.attr === "CREATIVE";
        return {
          ...p,
          completed: { ...p.completed, [today]: o },
          attributes: isCreative ? p.attributes : { ...p.attributes, [t.attr]: Math.max(0, cur + (was ? -t.attrXP : t.attrXP)) },
          creativeProgress: isCreative ? Math.max(0, (p.creativeProgress || 0) + (was ? -t.attrXP : t.attrXP)) : (p.creativeProgress || 0),
        };
      }),
    [today],
  );

  const claimMission = (id) => {
    const mission = MISSIONS.find((item) => item.id === id);
    if (!mission) return;
    setData((p) => {
      const claimKey = missionClaimKey(mission, today);
      if (p.missionClaims?.[claimKey]) return p;
      if (getMissionProgress(mission, p, today) < mission.target) return p;
      return {
        ...p,
        bonusXP: (p.bonusXP || 0) + mission.rewardXP,
        missionClaims: { ...(p.missionClaims || {}), [claimKey]: true },
        attributes: {
          ...p.attributes,
          [mission.attribute]: (p.attributes?.[mission.attribute] || 0) + mission.attributeXP,
        },
      };
    });
  };

  const unlockSkill = (id) => {
    const skill = SKILL_TREES.find((item) => item.id === id);
    if (!skill) return;
    setData((p) => {
      if (p.unlockedSkills?.[id]) return p;
      const attributeValue = p.attributes?.[skill.attribute] || 0;
      const playerLevel = levelFor(statsFor(p, today).xp);
      if (attributeValue < skill.required || playerLevel < skill.level) return p;
      return { ...p, unlockedSkills: { ...(p.unlockedSkills || {}), [id]: true } };
    });
  };

  const addGoal = (title, description = "", dueDate = "") => {
    const cleanTitle = title.trim();
    if (!cleanTitle) return false;
    setData((p) => ({
      ...p,
      goals: [{
        id: newId(),
        title: cleanTitle,
        description: description.trim(),
        dueDate: dueDate.trim(),
        createdAt: today,
        completed: false,
        completedAt: null,
      }, ...(p.goals || [])],
    }));
    return true;
  };

  const toggleGoal = (id) => setData((p) => ({
    ...p,
    goals: (p.goals || []).map((goal) => goal.id !== id ? goal : {
      ...goal,
      completed: !goal.completed,
      completedAt: goal.completed ? null : today,
    }),
  }));

  const deleteGoal = (id) => setData((p) => ({
    ...p,
    goals: (p.goals || []).filter((goal) => goal.id !== id),
  }));

  const addProject = (title, description = "", goalId = "", dueDate = "") => {
    const cleanTitle = title.trim();
    if (!cleanTitle) return false;
    setData((p) => ({
      ...p,
      projects: [{
        id: newId(),
        title: cleanTitle,
        description: description.trim(),
        goalId: goalId || "",
        dueDate: dueDate.trim(),
        status: "active",
        tasks: [],
        createdAt: today,
        completedAt: null,
      }, ...(p.projects || [])],
    }));
    return true;
  };

  const updateProjectStatus = (id, status) => {
    if (!["active", "paused", "completed"].includes(status)) return;
    setData((p) => ({
      ...p,
      projects: (p.projects || []).map((project) => project.id !== id ? project : {
        ...project,
        status,
        completedAt: status === "completed" ? today : null,
      }),
    }));
  };

  const addProjectTask = (projectId, title) => {
    const cleanTitle = title.trim();
    if (!cleanTitle) return false;
    setData((p) => ({
      ...p,
      projects: (p.projects || []).map((project) => project.id !== projectId ? project : {
        ...project,
        tasks: [{ id: newId(), title: cleanTitle, completed: false, createdAt: today }, ...(project.tasks || [])],
        status: project.status === "completed" ? "active" : project.status,
        completedAt: null,
      }),
    }));
    return true;
  };

  const toggleProjectTask = (projectId, taskId) => setData((p) => ({
    ...p,
    projects: (p.projects || []).map((project) => project.id !== projectId ? project : {
      ...project,
      tasks: (project.tasks || []).map((task) => task.id === taskId ? { ...task, completed: !task.completed } : task),
    }),
  }));

  const deleteProject = (id) => setData((p) => ({
    ...p,
    projects: (p.projects || []).filter((project) => project.id !== id),
  }));

  const saveNote = useCallback((text) => setData((p) => ({ ...p, notes: { ...p.notes, [today]: text } })), [today]);

  const addNoteEntry = (title, content, category = "general") => {
    const cleanContent = content.trim();
    if (!cleanContent) return false;
    const cleanTitle = title.trim();
    const safeCategory = ["general", "learning", "ideas"].includes(category) ? category : "general";
    setData((p) => ({
      ...p,
      noteEntries: [{
        id: newId(),
        title: cleanTitle || (safeCategory === "learning" ? "Learning note" : safeCategory === "ideas" ? "New idea" : "Untitled note"),
        content: cleanContent,
        category: safeCategory,
        createdAt: today,
        updatedAt: today,
      }, ...(p.noteEntries || [])],
    }));
    return true;
  };

  const updateNoteEntry = (id, title, content, category = "general") => {
    const cleanContent = content.trim();
    if (!cleanContent) return false;
    const safeCategory = ["general", "learning", "ideas"].includes(category) ? category : "general";
    setData((p) => ({
      ...p,
      noteEntries: (p.noteEntries || []).map((entry) => entry.id !== id ? entry : {
        ...entry,
        title: title.trim() || "Untitled note",
        content: cleanContent,
        category: safeCategory,
        updatedAt: today,
      }),
    }));
    return true;
  };

  const deleteNoteEntry = (id) => setData((p) => ({
    ...p,
    noteEntries: (p.noteEntries || []).filter((entry) => entry.id !== id),
  }));
  const addFinanceTransaction = (type, amount, category, date = today, note = "") => {
    const value = Number(amount);
    if (!["income", "expense"].includes(type) || !Number.isFinite(value) || value <= 0) return false;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date || "")) return false;
    const cleanCategory = String(category || "").trim();
    if (!cleanCategory) return false;
    setData((p) => ({
      ...p,
      financeTransactions: [{
        id: newId(), type, amount: Math.round(value * 100) / 100,
        category: cleanCategory, date, note: String(note || "").trim(), createdAt: today,
      }, ...(p.financeTransactions || [])],
    }));
    return true;
  };

  const deleteFinanceTransaction = (id) => setData((p) => ({
    ...p,
    financeTransactions: (p.financeTransactions || []).filter((item) => item.id !== id),
  }));

  const setFinanceBudget = (month, category, amount) => {
    const value = Number(amount);
    if (!/^\d{4}-\d{2}$/.test(month || "") || !String(category || "").trim() || !Number.isFinite(value) || value < 0) return false;
    setData((p) => ({
      ...p,
      financeBudgets: {
        ...(p.financeBudgets || {}),
        [month]: {
          ...(p.financeBudgets?.[month] || {}),
          [category.trim()]: Math.round(value * 100) / 100,
        },
      },
    }));
    return true;
  };

  const deleteFinanceBudget = (month, category) => setData((p) => {
    const monthBudgets = { ...(p.financeBudgets?.[month] || {}) };
    delete monthBudgets[category];
    const financeBudgets = { ...(p.financeBudgets || {}) };
    if (Object.keys(monthBudgets).length) financeBudgets[month] = monthBudgets;
    else delete financeBudgets[month];
    return { ...p, financeBudgets };
  });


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
  const setPlayerName = (name) => {
    const clean = String(name || "").trim().slice(0, 32);
    if (!clean) return false;
    setData((p) => ({ ...p, playerName: clean }));
    return true;
  };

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
  const addTodo = (title, repeat, options = {}) => {
    const clean = title.trim();
    if (!clean) return false;
    const repeatMode = options.repeatMode || (repeat ? "daily" : "none");
    if (!["none", "daily", "weekly"].includes(repeatMode)) return false;
    const priority = ["low", "medium", "high"].includes(options.priority) ? options.priority : "medium";
    const dueDate = typeof options.dueDate === "string" ? options.dueDate.trim() : "";
    if (dueDate && !/^\d{4}-\d{2}-\d{2}$/.test(dueDate)) return false;
    setData((p) => ({
      ...p,
      todos: [{
        id: newId(), title: clean, repeat: repeatMode !== "none", repeatMode,
        priority, dueDate, date: today, doneOn: {},
      }, ...(p.todos || [])],
    }));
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
      const cur = p.attributes.DISC || 0;
      return { ...p, todos, attributes: { ...p.attributes, DISC: Math.max(0, cur + (was ? -1 : 1)) } };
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

  const setReminderTime = async (hour, minute = data.reminderMinute) => {
    const safeHour = Math.max(0, Math.min(23, Math.floor(Number(hour) || 0)));
    const safeMinute = Math.max(0, Math.min(59, Math.floor(Number(minute) || 0)));
    setData((p) => ({ ...p, reminderHour: safeHour, reminderMinute: safeMinute }));
    if (data.reminders) {
      try { await scheduleDaily(safeHour, safeMinute); } catch (e) {
        Alert.alert("Reminder update failed", "Your saved time was changed, but the notification could not be rescheduled.");
      }
    }
  };

  const setReminderHour = (hour) => setReminderTime(hour, data.reminderMinute);

  const exportBackup = () => JSON.stringify({
    app: "ASCEND",
    formatVersion: 1,
    exportedAt: new Date().toISOString(),
    data,
  }, null, 2);

  const importBackup = async (rawBackup) => {
    try {
      if (typeof rawBackup !== "string" || rawBackup.length > 10 * 1024 * 1024) {
        return { ok: false, error: "Backup is empty or exceeds the 10 MB import limit." };
      }
      const parsed = JSON.parse(rawBackup);
      if (parsed?.app === "ASCEND" && parsed.formatVersion !== 1) {
        return { ok: false, error: "This backup format version is not supported by this ASCEND release." };
      }
      const payload = parsed?.app === "ASCEND" ? parsed.data : parsed;
      if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
        return { ok: false, error: "This file is not a valid ASCEND backup." };
      }
      const objectFields = ["completed", "notes", "attributes", "roadmap", "missionClaims", "unlockedSkills", "financeBudgets"];
      for (const field of objectFields) {
        if (payload[field] !== undefined && (!payload[field] || typeof payload[field] !== "object" || Array.isArray(payload[field]))) {
          return { ok: false, error: `The backup contains invalid ${field} data.` };
        }
      }
      const arrayFields = ["todos", "goals", "projects", "noteEntries", "financeTransactions", "penalties"];
      for (const field of arrayFields) {
        if (payload[field] !== undefined && !Array.isArray(payload[field])) {
          return { ok: false, error: `The backup contains invalid ${field} data.` };
        }
      }
      if (Number(payload.schemaVersion || 0) > STORAGE_SCHEMA_VERSION) {
        return { ok: false, error: "This backup was created by a newer ASCEND data version. Update the app before restoring it." };
      }
      const backupStart = typeof payload.startDate === "string" ? new Date(payload.startDate + "T12:00:00") : null;
      const validStart = backupStart && !Number.isNaN(backupStart.getTime())
        && /^\d{4}-\d{2}-\d{2}$/.test(payload.startDate)
        && backupStart.getFullYear() === Number(payload.startDate.slice(0, 4))
        && backupStart.getMonth() + 1 === Number(payload.startDate.slice(5, 7))
        && backupStart.getDate() === Number(payload.startDate.slice(8, 10));
      if (!validStart) {
        return { ok: false, error: "The backup is missing a valid journey start date." };
      }
      const restored = migrateStoredData(payload);
      // Persist first. If storage rejects the write, the current in-memory save remains active.
      await AsyncStorage.setItem(KEY, JSON.stringify(restored));
      setData(restored);
      try {
        if (restored.reminders) await scheduleDaily(restored.reminderHour, restored.reminderMinute);
        else await Notifications.cancelAllScheduledNotificationsAsync();
      } catch (notificationError) {
        return { ok: true, warning: "Data was restored, but the daily reminder could not be rescheduled. Check notification permissions in Android settings." };
      }
      return { ok: true };
    } catch (error) {
      return { ok: false, error: "The backup could not be read or saved. Your current data has not been replaced." };
    }
  };

  const resetAll = async () => {
    try { await Notifications.cancelAllScheduledNotificationsAsync(); } catch (e) {}
    setData(initial());
  };

  const value = {
    data, loaded, loadError, today, day, tasks, done, stats, rank, level, missions, claimMission, unlockSkill,
    addGoal, toggleGoal, deleteGoal,
    addProject, updateProjectStatus, addProjectTask, toggleProjectTask, deleteProject,
    toggleTask, saveNote, addNoteEntry, updateNoteEntry, deleteNoteEntry,
    addFinanceTransaction, deleteFinanceTransaction, setFinanceBudget, deleteFinanceBudget, recordMissed, toggleRoadmap, changeWorkoutLevel,
    acceptChallenge, setPlayerName, todosToday, addTodo, toggleTodo, deleteTodo,
    setReminders, setReminderHour, setReminderTime, exportBackup, importBackup, resetAll,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
