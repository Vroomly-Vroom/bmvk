export type Highlight = {
  name: string;
  achievement: string;
  story: string;
  tag: string;
  photoAlt: string;
};

export const highlights: Highlight[] = [
  {
    name: "Manoj Kumar",
    achievement: "Cycling, Special Olympics",
    story: "Manoj trained on the roads around Malleshwaram and represented India in cycling at the Special Olympics.",
    tag: "Special Olympics",
    photoAlt: "Manoj Kumar on his racing bicycle",
  },
  {
    name: "Indumati",
    achievement: "Gold medal, Special Olympics",
    story: "Indumati won gold at the Special Olympics. Today she earns her own living through tailoring.",
    tag: "Gold medal",
    photoAlt: "Indumati with her gold medal",
  },
  {
    name: "Cricket team",
    achievement: "Asia Pacific cricket gold",
    story: "Our students were part of the team that brought home gold at the Asia Pacific cricket tournament.",
    tag: "Asia Pacific",
    photoAlt: "The cricket team with their gold medals",
  },
];

export const achievementStats = [
  { value: "1 gold · 3 silver", label: "State medals in floor hockey" },
  { value: "1", label: "Suvarna Vidya Kendra award" },
  { value: "3", label: "Suvarna Balashree Ratna awards" },
  { value: "16", label: "Alumni in jobs after the AEPC sewing course" },
];
