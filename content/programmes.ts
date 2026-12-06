export type ClassLevel = {
  level: number;
  title: string;
  focus: string;
  skills: string[];
};

/** Six-level group system. Proposal sections 4 and 5 say six classes; section 3 says "Group 1 to 7". TBC: number of groups. */
export const classLevels: ClassLevel[] = [
  {
    level: 1,
    title: "First steps",
    focus: "Basic functions: eye contact, attention and first sounds.",
    skills: ["Eye contact and attention", "Responding to name", "Sitting and waiting"],
  },
  {
    level: 2,
    title: "Communication",
    focus: "Speech, gestures and simple words for everyday needs.",
    skills: ["Speech and gestures", "Following simple instructions", "Naming objects"],
  },
  {
    level: 3,
    title: "Self-care",
    focus: "Daily-living skills such as eating, dressing and hygiene.",
    skills: ["Eating and dressing", "Personal hygiene", "Toilet routines"],
  },
  {
    level: 4,
    title: "Functional learning",
    focus: "Functional reading, numbers, money and time.",
    skills: ["Reading signs and labels", "Counting and money", "Telling time"],
  },
  {
    level: 5,
    title: "Life skills",
    focus: "Independence at home and in the community.",
    skills: ["Using transport safely", "Shopping and cooking basics", "Social skills"],
  },
  {
    level: 6,
    title: "Work skills",
    focus: "Vocational training and making real products.",
    skills: ["Tailoring and tote bags", "Screen printing and crafts", "Workplace habits"],
  },
];

export const programmePanels = [
  {
    title: "How a child moves up",
    text: "Teachers assess each child regularly against clear goals for their group. When a child is ready, they move up — at their own pace, with no pressure.",
    icon: "footprints" as const,
  },
  {
    title: "Parent training & counselling",
    text: "We train parents to continue therapy and learning at home, and offer counselling to the whole family.",
    icon: "users" as const,
  },
];

/** Placeholder progress story. Replace with a real story shared with parental consent. First name only. */
export const progressStory = {
  name: "Ravi",
  text: "Ravi joined BMVK at age 8 and did not make eye contact. Six years later he works the screen-printing table, and his tote bags sell out at our annual fair.",
  isPlaceholder: true,
};
