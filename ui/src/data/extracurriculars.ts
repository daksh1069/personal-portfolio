export type Extracurricular = {
  title: string;
  team?: string;
  period: string;
  description?: string;
  highlights: string[];
};

export const extracurriculars: Extracurricular[] = [
  {
    title: "Vanguard ETF Challenge 2026",
    team: "Team WolfPack",
    period: "Oct – Dec 2026",
    description:
      "Managed a simulated $1M ETF portfolio over seven weeks in a four-person team, ranked on Sharpe ratio.",
    highlights: ["4th of 89 teams", "Invited to NYSE Closing Bell Ceremony"],
  },
];
