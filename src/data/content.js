export const TODO_XP = 10; // Tejas for each custom quest you clear

export const TASKS = [
  { id: "workout", title: "Physical Training", category: "BODY", minutes: 30, xp: 30, attr: "strength", attrXP: 3 },
  { id: "c", title: "C Programming", category: "CODE", minutes: 60, xp: 50, attr: "intelligence", attrXP: 4 },
  { id: "python", title: "Python Programming", category: "CODE", minutes: 60, xp: 50, attr: "intelligence", attrXP: 4 },
  { id: "web", title: "Website Development", category: "BUILD", minutes: 120, xp: 80, attr: "intelligence", attrXP: 5 },
  { id: "drawing", title: "Drawing Practice", category: "CRAFT", minutes: 30, xp: 25, attr: "creativity", attrXP: 3 },
  { id: "handwriting", title: "Handwriting Practice", category: "CRAFT", minutes: 30, xp: 25, attr: "discipline", attrXP: 3 },
  { id: "reading", title: "Book Reading", category: "MIND", minutes: 30, xp: 25, attr: "intelligence", attrXP: 3 },
];

export const CHALLENGES = {
  c: [
    "Print your name and age", "Add two numbers", "Check even or odd", "Find the largest of 3 numbers",
    "Print a multiplication table", "Calculate factorial", "Check prime number", "Reverse a number",
    "Count digits", "Check palindrome number",
  ],
  python: [
    "Print a greeting using input", "Build a basic calculator", "Check even or odd", "Find the largest of 3 numbers",
    "Count vowels in a string", "Find max and min in a list", "Count word frequency with a dictionary",
    "Create a function-based calculator", "Read and write a text file", "Build a command-line task list",
  ],
};

export const ROADMAPS = [
  { id: "html", name: "HTML foundations", desc: "Semantic structure, forms and accessible markup", group: "Web" },
  { id: "css", name: "CSS foundations", desc: "Box model, typography, Flexbox, Grid and responsive design", group: "Web" },
  { id: "js", name: "JavaScript essentials", desc: "DOM, events, arrays, objects and async basics", group: "Web" },
  { id: "react", name: "React foundations", desc: "Components, props, state, hooks and routing", group: "Web" },
  { id: "project", name: "Ship a complete website", desc: "Build, test, polish and deploy a responsive project", group: "Web" },
  { id: "c-basics", name: "C fundamentals", desc: "Control flow, functions, arrays, pointers and files", group: "C" },
  { id: "py-basics", name: "Python fundamentals", desc: "Data structures, functions, files and exceptions", group: "Python" },
];

export const BADGES = [
  { id: "first", name: "First Blood", desc: "Complete your first Sadhana", test: (s) => s.totalDone >= 1, icon: "✦" },
  { id: "ten", name: "Tenacity", desc: "Complete 10 Sadhana", test: (s) => s.totalDone >= 10, icon: "◆" },
  { id: "fifty", name: "Relentless", desc: "Complete 50 Sadhana", test: (s) => s.totalDone >= 50, icon: "⬟" },
  { id: "hundred", name: "Centurion", desc: "Complete 100 Sadhana", test: (s) => s.totalDone >= 100, icon: "♛" },
  { id: "streak3", name: "On the Rise", desc: "Reach a 3-day streak", test: (s) => s.bestStreak >= 3, icon: "🔥" },
  { id: "streak7", name: "Unbroken", desc: "Reach a 7-day streak", test: (s) => s.bestStreak >= 7, icon: "⚡" },
  { id: "all", name: "Perfect Day", desc: "Clear all 7 Sadhana in one day", test: (s) => s.perfectDays >= 1, icon: "★" },
  { id: "self", name: "Self-Driven", desc: "Clear 10 of your own quests", test: (s) => s.todosDone >= 10, icon: "✎" },
  { id: "xp1000", name: "Awakened", desc: "Earn 1,000 Tejas Points", test: (s) => s.xp >= 1000, icon: "✧" },
];
