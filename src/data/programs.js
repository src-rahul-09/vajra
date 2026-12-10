// Daily programmes for Physical Training, Drawing and Handwriting.

// ---------- Workout: absolute beginner, full body, built for steady fat loss ----------
export const WORKOUT_LEVELS = [
  {
    name: "Foundation", rounds: 2, rest: "45 sec",
    moves: [["Wall push-ups", "6"], ["Chair sit-to-stands", "8"], ["Glute bridges", "8"], ["Bird-dog (slow)", "4 per side"], ["Knee-up march in place", "30 sec"], ["Plank with hands on a wall or counter", "15 sec"]],
  },
  {
    name: "Build", rounds: 2, rest: "40 sec",
    moves: [["Counter incline push-ups", "6"], ["Chair squats (light tap)", "10"], ["Glute bridges", "10"], ["Bird-dog", "6 per side"], ["Step-back lunge holding support", "5 per side"], ["Counter plank", "20 sec"], ["Step jacks (no jumping)", "30 sec"]],
  },
  {
    name: "Strengthen", rounds: 3, rest: "40 sec",
    moves: [["Incline push-ups (lower surface)", "8"], ["Bodyweight squats", "10"], ["Reverse lunges", "6 per side"], ["Glute bridges, hold 2 sec", "10"], ["Dead bug", "6 per side"], ["Plank on knees", "20 sec"], ["Step jacks", "40 sec"]],
  },
  {
    name: "Burn", rounds: 3, rest: "30 sec",
    moves: [["Knee push-ups", "8"], ["Bodyweight squats", "12"], ["Reverse lunges", "8 per side"], ["Single-leg glute bridge", "6 per side"], ["Plank", "25 sec"], ["Slow mountain climbers (hands on counter)", "20 sec"], ["Skater steps or low-impact jacks", "40 sec"]],
  },
  {
    name: "Challenge", rounds: 3, rest: "30 sec",
    moves: [["Push-ups (knee or full)", "8–10"], ["Squats", "15"], ["Reverse lunges", "10 per side"], ["Single-leg glute bridge", "8 per side"], ["Plank", "40 sec"], ["Mountain climbers", "30 sec"], ["Squat-and-reach", "45 sec"]],
  },
];

const WEEK = ["circuit", "walk", "circuit", "easy", "circuit", "long", "rest"];
const WALK_MIN = [20, 25, 30, 35, 40];

export const workoutFor = (day, level = 0) => {
  const lv = Math.max(0, Math.min(4, level));
  const L = WORKOUT_LEVELS[lv];
  switch (WEEK[(day - 1) % 7]) {
    case "circuit":
      return [
        `Full-body circuit · Level ${lv + 1} ${L.name} (about 30 min)`,
        "Warm-up (5 min): march in place, arm circles, hip circles and a few gentle squats.",
        `Circuit: ${L.rounds} rounds, rest ${L.rest} between moves.`,
        ...L.moves.map(([n, a]) => `• ${n}: ${a}`),
        "Cool-down (5 min): slow walk, then stretch calves, thighs, chest and shoulders.",
        "Effort: you should still be able to talk in short sentences. Stop for sharp pain, dizziness or chest tightness.",
      ].join("\n");
    case "walk":
      return `Brisk walk · ${WALK_MIN[lv]} minutes.\nA pace where you can talk but not sing. Stand tall, swing your arms, land softly. Walking burns steady energy with very low injury risk.`;
    case "easy":
      return "Easy walk + mobility · 30 minutes.\n15–20 min relaxed walk, then 5–10 min of neck, shoulder, hip and ankle circles with a gentle hamstring and chest stretch.";
    case "long":
      return "Long walk or active fun · 30–40 minutes.\nA longer walk, cycling, dancing or a sport you enjoy. Keep it steady and enjoyable; this is your fat-burning, mood-lifting day.";
    default:
      return "Rest and recover.\nDo 10 minutes of gentle full-body stretching, drink water and sleep well. Your body adapts and gets stronger on rest days.";
  }
};

// ---------- Drawing: 15 weekly themes, 7 daily exercise types ----------
const DRAW_THEMES = [
  ["lines and control", "parallel lines, curves, zig-zags and loops", "simple line patterns"],
  ["basic shapes", "circles, squares, triangles and ovals of different sizes", "a book, a plate and a box"],
  ["3D forms", "cubes, cylinders, spheres and cones", "a box, a can and a ball"],
  ["light and shading", "value scales and shaded spheres with a cast shadow", "a ball lit from one side"],
  ["everyday objects", "simple boxy and round shapes combined", "a mug or a bottle"],
  ["proportion and measuring", "comparing heights, widths and angles with your pencil", "a chair or a shoe"],
  ["perspective", "one-point and two-point boxes on a horizon line", "a stack of books"],
  ["still life", "overlapping objects with shared shadows", "three objects on a table"],
  ["texture", "hatching, cross-hatching and stippling swatches", "fabric, wood or a fruit peel"],
  ["plants and nature", "leaf shapes, branching and petals", "a leaf or a small plant"],
  ["hands and feet", "simplified box-and-cylinder hands", "your own hand"],
  ["faces", "the head oval, centre line and feature placement", "a face from a photo"],
  ["gesture and figure", "30-second stick-figure poses", "a person in a photo"],
  ["environments", "rooms and streets using perspective", "the corner of your room"],
  ["your own piece", "planning, outlining and finishing", "a subject you choose"],
];

export const drawingFor = (day) => {
  const [name, drill, subject] = DRAW_THEMES[Math.min(DRAW_THEMES.length, Math.ceil(day / 7)) - 1];
  return [
    `Week theme: ${name}. Learn: watch or read one short lesson (10 min), then copy 2 reference examples slowly.`,
    `Drill: fill a page with ${drill}. Keep lines light and relaxed.`,
    `Reference: draw ${subject} from a photo or screen. Start with simple shapes before details.`,
    `From life: draw ${subject} in front of you for 15 minutes. Squint to see the big shapes and shadows first.`,
    `Combine: make 3 small thumbnails using ${name}, pick the best and enlarge it.`,
    `Challenge: one 20-minute drawing of ${subject} with no erasing. Accept the mistakes.`,
    "Review: lay out this week's pages, mark one thing that improved and one to fix, then redraw your weakest sketch.",
  ][(day - 1) % 7];
};

// ---------- Handwriting: 15 weekly themes ----------
const HAND_THEMES = [
  ["posture and pen grip", "slanted lines, loops and waves across the page", "a page of continuous strokes"],
  ["lowercase letters", "one letter group per line, slow and even (a c d g o q first)", "the whole lowercase alphabet"],
  ["tall and tail letters", "b d h k l and g j p q y, with equal heights and tails", "words using those letters"],
  ["capital letters", "A to Z with steady strokes", "your name and the names of five cities"],
  ["numbers and punctuation", "0–9 in rows, then commas, full stops and question marks", "a dated to-do list"],
  ["size and baseline", "letters of one height sitting on the line", "one sentence per line"],
  ["spacing", "even gaps between letters and words (about one letter o)", "short sentences"],
  ["sentences", "full sentences using every letter", "the quick brown fox jumps over the lazy dog"],
  ["slant and consistency", "a constant slant using light guide lines", "a short paragraph"],
  ["speed with control", "writing a little faster while every letter stays readable", "a paragraph from your book"],
  ["joining letters", "common pairs such as th, er, in, an and ou", "words with those pairs"],
  ["neat notes", "headings, underlines and bullet lists", "notes from today's coding"],
  ["journal writing", "a half-page daily entry", "your day, in clean writing"],
  ["copywork", "copying a favourite paragraph neatly", "a paragraph you like"],
  ["your own style", "choosing your best letterforms from earlier pages", "a final showcase page"],
];

export const handwritingFor = (day) => {
  const [name, drill, subject] = HAND_THEMES[Math.min(HAND_THEMES.length, Math.ceil(day / 7)) - 1];
  return [
    `Week theme: ${name}. Read the guide tips, then write 3 slow practice lines.`,
    `Drill: fill a page with ${drill}.`,
    `Write: ${subject}. Letter quality over speed.`,
    "Pace: repeat yesterday's page about 10% faster, keeping every letter readable.",
    `Apply: use ${name} in 5 real sentences (a to-do list, a note, a message).`,
    `Challenge: one full page in your neatest writing, focused on ${name}.`,
    "Review: compare this week's page with your first sample. Mark one improvement and one thing to fix.",
  ][(day - 1) % 7];
};
