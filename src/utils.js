import { TASKS, TODO_XP } from "./data/content";
import { workoutFor, drawingFor, handwritingFor } from "./data/programs";
import { GUIDE_FOR } from "./data/guides";
import { C_TRACK, PY_TRACK, WEB_TRACK } from "./data/tracks";

const pad = (n) => String(n).padStart(2, "0");
const keyOf = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export const todayKey = () => keyOf(new Date());

export const shiftKey = (key, offset) => {
  const d = new Date(key + "T12:00:00");
  d.setDate(d.getDate() + offset);
  return keyOf(d);
};

export const dateKey = (year, monthIndex, day) => `${year}-${pad(monthIndex + 1)}-${pad(day)}`;

export const isValidDateKey = (value) => {
  if (typeof value !== "string" || !/^\\d{4}-\\d{2}-\\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
};

export const dayNum = (start, today = todayKey()) =>
  Math.max(
    1,
    Math.floor((new Date(today + "T00:00:00") - new Date(start + "T00:00:00")) / 86400000) + 1,
  );

export const prettyDate = (key) =>
  new Date(key + "T12:00:00").toLocaleDateString("en-US", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });

export const fmtTime = (v) => `${pad(Math.floor(v / 60))}:${pad(v % 60)}`;

export const rankFor = (xp) => {
  const level = levelFor(xp);
  return level >= 100 ? "SSS"
    : level >= 91 ? "SS"
    : level >= 71 ? "S"
    : level >= 51 ? "A"
    : level >= 36 ? "B"
    : level >= 21 ? "C"
    : level >= 11 ? "D"
    : "E";
};

const XP_PER_LEVEL = 150;
export const levelFor = (xp) => 1 + Math.floor(xp / XP_PER_LEVEL);
export const levelProgress = (xp) => (xp % XP_PER_LEVEL) / XP_PER_LEVEL;

const sumXP = (completed) =>
  Object.values(completed).reduce((n, obj) => n + TASKS.reduce((s, t) => s + (obj[t.id] ? t.xp : 0), 0), 0);

export const statsFor = (state, today = todayKey()) => {
  const entries = Object.entries(state.completed);
  const hasAny = (k) => state.completed[k] && TASKS.some((t) => state.completed[k][t.id]);
  const totalDone = entries.reduce((n, [, o]) => n + TASKS.filter((t) => o[t.id]).length, 0);
  const perfectDays = entries.filter(([, o]) => TASKS.every((t) => o[t.id])).length;

  // A streak stays alive until the day ends: start from yesterday if today is still empty.
  let streak = 0;
  let cursor = hasAny(today) ? today : shiftKey(today, -1);
  while (hasAny(cursor)) {
    streak++;
    cursor = shiftKey(cursor, -1);
  }

  let run = 0, best = 0;
  const keys = entries.map((x) => x[0]).sort();
  for (let i = 0; i < keys.length; i++) {
    run = hasAny(keys[i]) ? (i && shiftKey(keys[i - 1], 1) === keys[i] ? run + 1 : 1) : 0;
    best = Math.max(best, run);
  }
  const todosDone = (state.todos || []).reduce((n, t) => n + Object.keys(t.doneOn || {}).length, 0);
  return {
    totalDone, perfectDays, streak, todosDone,
    bestStreak: Math.max(best, streak),
    xp: sumXP(state.completed) + todosDone * TODO_XP + (state.bonusXP || 0),
  };
};

const getDailyProject = (track, day) => {
  const project = track[Math.min(day - 1, track.length - 1)];
  if (project.type === "BIG PROJECT") {
    return {
      ...project,
      detail: `Part ${project.part}: ${project.desc}`,
    };
  }
  return { ...project, detail: project.desc };
};

// A custom quest shows on its own day; unfinished one-offs carry over; repeating ones show daily.
export const todoVisible = (t, key) => {
  const mode = t.repeatMode || (t.repeat ? "daily" : "none");
  if (mode === "daily") return key >= t.date;
  if (mode === "weekly") {
    const created = new Date(t.date + "T12:00:00").getDay();
    const current = new Date(key + "T12:00:00").getDay();
    return key >= t.date && created === current;
  }
  return key === t.date || !!t.doneOn?.[key] || (key > t.date && Object.keys(t.doneOn || {}).length === 0);
};

export const newId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

export const dayTasks = (day, workoutLevel = 0) =>
  TASKS.map((t) => {
    const project =
      t.id === "c" ? getDailyProject(C_TRACK, day)
      : t.id === "python" ? getDailyProject(PY_TRACK, day)
      : t.id === "web" ? getDailyProject(WEB_TRACK, day)
      : null;

    const detail = project
      ? project.detail
      : t.id === "workout" ? workoutFor(day, workoutLevel)
      : t.id === "drawing" ? drawingFor(day)
      : t.id === "handwriting" ? handwritingFor(day)
      : "Read for 30 minutes. Record one useful idea.";

    return {
      ...t,
      detail,
      guide: GUIDE_FOR[t.id],
      projectTitle: project?.title,
      projectType: project?.type,
      projectNumber: project?.number,
      projectPart: project?.part,
    };
  });
