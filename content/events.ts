export type WeeklyItem = { day: string; items: string[] };

export const weeklyRhythm: WeeklyItem[] = [
  { day: "Monday", items: ["Daily classes", "Physiotherapy"] },
  { day: "Tuesday", items: ["Daily classes", "Speech therapy", "Skills workshop"] },
  { day: "Wednesday", items: ["Daily classes", "Sports and games"] },
  { day: "Thursday", items: ["Daily classes", "Bhajan in the activity hall", "Physiotherapy"] },
  { day: "Friday", items: ["Daily classes", "Speech therapy", "Skills workshop"] },
];

export type SchoolEvent = { date: string; title: string; text: string; kind: "Celebration" | "Excursion" | "Sports" | "Event" };

/** Placeholder events. Staff will post real events once a CMS is connected. */
export const events: SchoolEvent[] = [
  { date: "2026-11-14", title: "Children's Day celebration", text: "Songs, games and a special lunch for every child.", kind: "Celebration" },
  { date: "2026-11-01", title: "Kannada Rajyotsava", text: "Students performed folk songs and dances for parents.", kind: "Celebration" },
  { date: "2026-10-18", title: "Excursion to Lalbagh", text: "A morning among the flowers and trees of Lalbagh.", kind: "Excursion" },
  { date: "2026-09-25", title: "Annual sports day", text: "Races, floor hockey and cycling, with medals for all.", kind: "Sports" },
  { date: "2026-08-15", title: "Independence Day", text: "Flag hoisting, march past and cultural programme.", kind: "Celebration" },
];
