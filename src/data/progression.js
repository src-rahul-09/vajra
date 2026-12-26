export const ATTRIBUTE_META = [
  { key: "STR", name: "Strength", subtitle: "Physical power and training", color: "#FF647C" },
  { key: "INT", name: "Intelligence", subtitle: "Reasoning and academics", color: "#8B6CFF" },
  { key: "VIT", name: "Vitality", subtitle: "Health, stamina and recovery", color: "#4ADA03" },
  { key: "DEX", name: "Dexterity", subtitle: "Technical and practical skill", color: "#315DCC" },
  { key: "WIS", name: "Wisdom", subtitle: "Reading and accumulated knowledge", color: "#8750F7" },
  { key: "CHA", name: "Charisma", subtitle: "Communication and confidence", color: "#D9B66F" },
  { key: "DISC", name: "Discipline", subtitle: "Consistency and self-command", color: "#C2B1FF" },
];

export const SKILL_TREES = [
  { id: "str_foundation", attribute: "STR", name: "Iron Foundation", description: "Build a reliable foundation through consistent physical training.", required: 10, level: 3 },
  { id: "str_conditioning", attribute: "STR", name: "Conditioning", description: "Develop strength through progressive, controlled training.", required: 30, level: 8 },
  { id: "int_curiosity", attribute: "INT", name: "Curious Mind", description: "Turn questions into structured learning.", required: 10, level: 3 },
  { id: "int_problem_solver", attribute: "INT", name: "Problem Solver", description: "Approach difficult problems with patience and logic.", required: 30, level: 8 },
  { id: "vit_recovery", attribute: "VIT", name: "Recovery Sense", description: "Respect rest, sleep and sustainable effort.", required: 10, level: 3 },
  { id: "vit_endurance", attribute: "VIT", name: "Endurance", description: "Build stamina without neglecting recovery.", required: 30, level: 8 },
  { id: "dex_craft", attribute: "DEX", name: "Craft Apprentice", description: "Strengthen practical and technical execution.", required: 10, level: 3 },
  { id: "dex_builder", attribute: "DEX", name: "Builder's Instinct", description: "Turn knowledge into working projects.", required: 30, level: 8 },
  { id: "wis_reader", attribute: "WIS", name: "Scholar's Eye", description: "Collect useful ideas and reflect on them.", required: 10, level: 3 },
  { id: "wis_judgement", attribute: "WIS", name: "Clear Judgement", description: "Connect knowledge and make thoughtful decisions.", required: 30, level: 8 },
  { id: "cha_presence", attribute: "CHA", name: "Steady Presence", description: "Practice clear and respectful communication.", required: 10, level: 3 },
  { id: "cha_expression", attribute: "CHA", name: "Confident Voice", description: "Express ideas with clarity and confidence.", required: 30, level: 8 },
  { id: "disc_consistency", attribute: "DISC", name: "Daily Resolve", description: "Keep promises made to yourself.", required: 10, level: 3 },
  { id: "disc_mastery", attribute: "DISC", name: "Self-Mastery", description: "Sustain effort through long-term commitments.", required: 30, level: 8 },
];

export const rankTitle = (rank) => ({
  E: "Awakened Beginner",
  D: "Rising Initiate",
  C: "Proven Adept",
  B: "Seasoned Warrior",
  A: "Elite Ascendant",
  S: "Master Ascendant",
  SS: "Transcendent",
  SSS: "Limitless",
}[rank] || "Unranked");
