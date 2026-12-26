import { TASKS } from "../data/content";
import { MISSIONS } from "../data/missions";
const shiftKey = (key, offset) => {
  const date = new Date(key + "T12:00:00");
  date.setDate(date.getDate() + offset);
  const pad = (value) => String(value).padStart(2, "0");
  return date.getFullYear() + "-" + pad(date.getMonth() + 1) + "-" + pad(date.getDate());
};

export const periodKeyFor = (period, today) => {
  if (period === "daily") return today;
  if (period === "monthly") return today.slice(0, 7) + "-01";
  const date = new Date(today + "T12:00:00");
  const offset = (date.getDay() + 6) % 7;
  return shiftKey(today, -offset);
};

const periodRange = (period, today) => {
  const start = periodKeyFor(period, today);
  if (period === "daily") return [start, start];
  const days = period === "weekly" ? 7 : new Date(
    Number(start.slice(0, 4)),
    Number(start.slice(5, 7)),
    0,
  ).getDate();
  return [start, shiftKey(start, days - 1)];
};

const dateKeysBetween = (start, end) => {
  const keys = [];
  for (let key = start; key <= end; key = shiftKey(key, 1)) keys.push(key);
  return keys;
};

export const missionClaimKey = (mission, today) =>
  `${mission.period}:${periodKeyFor(mission.period, today)}:${mission.id}`;

export const getMissionProgress = (mission, state, today) => {
  const [start, end] = periodRange(mission.period, today);
  const keys = dateKeysBetween(start, end);
  if (mission.metric === "taskClears") {
    return keys.reduce((total, key) => {
      const completed = state.completed?.[key] || {};
      return total + TASKS.filter((task) => completed[task.id]).length;
    }, 0);
  }
  if (mission.metric === "activeDays") {
    return keys.filter((key) => {
      const completed = state.completed?.[key] || {};
      return TASKS.some((task) => completed[task.id]);
    }).length;
  }
  if (mission.metric === "perfectDays") {
    return keys.filter((key) => {
      const completed = state.completed?.[key] || {};
      return TASKS.every((task) => completed[task.id]);
    }).length;
  }
  if (mission.metric === "customClears") {
    return (state.todos || []).reduce((total, todo) => {
      return total + Object.keys(todo.doneOn || {}).filter((key) => key >= start && key <= end).length;
    }, 0);
  }
  return 0;
};

export const getMissions = (state, today) =>
  MISSIONS.map((mission) => {
    const progress = getMissionProgress(mission, state, today);
    const claimKey = missionClaimKey(mission, today);
    const claimed = !!state.missionClaims?.[claimKey];
    return {
      ...mission,
      progress: Math.min(progress, mission.target),
      claimed,
      ready: progress >= mission.target && !claimed,
      claimKey,
    };
  });
