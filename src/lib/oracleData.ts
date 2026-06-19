import type { OracleType } from "@/lib/types";

export const ORACLES: OracleType[] = [
  {
    id: "duck",
    name: "Duck Oracle",
    emoji: "🦆",
    description: "Waddles into truth by accident.",
    voice: "confident nonsense",
  },
  {
    id: "octopus",
    name: "Octopus Oracle",
    emoji: "🐙",
    description: "Too many arms, too many opinions.",
    voice: "mystical and dramatic",
  },
  {
    id: "chaos-goblin",
    name: "Chaos Goblin",
    emoji: "🧌",
    description: "Predicts maximum drama.",
    voice: "unhinged but friendly",
  },
  {
    id: "uncle",
    name: "Overconfident Uncle",
    emoji: "👴",
    description: "Three highlights. Total certainty.",
    voice: "loud, certain, possibly wrong",
  },
  {
    id: "spreadsheet",
    name: "Spreadsheet Analyst",
    emoji: "📊",
    description: "Invents numbers with a straight face.",
    voice: "fake analytical",
  },
  {
    id: "grandma",
    name: "Grandma Who Knows Ball",
    emoji: "👵",
    description: "Sweet voice. Brutal instincts.",
    voice: "warm but ruthless",
  },
];

export const CHAOS_EVENTS = [
  "A VAR delay in the 63rd minute becomes a full family meeting.",
  "Someone scores immediately after the commentator says nothing is happening.",
  "A defender points at everyone except themselves.",
  "The goalkeeper becomes a philosopher before a goal kick.",
  "A corner kick causes group-chat-wide panic.",
  "One team briefly forgets how throw-ins work.",
  "A substitute becomes the main character.",
  "The referee reaches peak theater.",
  "A harmless pass becomes a national emergency.",
  "The ball hits the post and ruins everyone’s personality.",
  "A player celebrates before noticing the flag.",
  "The camera finds the saddest fan in the stadium.",
  "The match becomes 80% vibes and 20% tactics.",
  "A clearance lands in another zip code.",
  "A late goal turns the group chat into a weather event.",
];

export const LOSING_EXCUSES = [
  "The sun was in our tactics.",
  "The grass had an agenda.",
  "We were saving goals for later.",
  "The vibes were not properly hydrated.",
  "The referee misunderstood our art.",
  "Our formation was still buffering.",
  "We peaked during warmups.",
  "The group chat jinxed it.",
  "The socks were emotionally heavy.",
  "We were respecting the drama arc.",
  "The tactics were in airplane mode.",
  "Our best chances were theoretical.",
  "The halftime oranges were suspicious.",
  "We had possession of the moral victory.",
  "The win was delayed for narrative reasons.",
];

export const CONFIDENCE_LABELS = [
  "emotionally verified",
  "spiritually laminated",
  "backed by vibes",
  "pending VAR review",
  "scientifically suspicious",
  "approved by the group chat",
  "mathematically dramatic",
  "certified by snack table energy",
  "aggressively approximate",
  "based on one feather and a feeling",
];

export const SCORELINES = [
  [1, 0],
  [2, 0],
  [2, 1],
  [3, 1],
  [3, 2],
  [4, 2],
] as const;

export const ORACLE_QUOTES: Record<string, string[]> = {
  duck: [
    "The duck has waddled. The truth is wet.",
    "Quack once for victory, twice for chaos.",
    "The pond accepts this result.",
    "I saw ripples. I refuse to explain.",
    "Bread crumbs never lie.",
  ],
  octopus: [
    "All eight arms point toward trouble.",
    "The tentacles have reviewed the footage.",
    "Destiny is slippery today.",
    "I consulted the deep and the deep is dramatic.",
    "The sea does not care about your formation.",
  ],
  "chaos-goblin": [
    "I picked the funniest timeline.",
    "Tactics are temporary. Chaos is forever.",
    "The match script has been replaced with confetti.",
    "Someone is about to become a meme.",
    "Normal football has left the building.",
  ],
  uncle: [
    "I called this before kickoff, obviously.",
    "Back in my day, this was simple.",
    "They just need to want it more. Analysis complete.",
    "I have seen three highlights and reached certainty.",
    "Trust me. I know ball.",
  ],
  spreadsheet: [
    "The data says vibes are up 37%.",
    "My model assigned drama a confidence interval.",
    "Expected chaos is outperforming baseline panic.",
    "The numbers are clear if you ignore the numbers.",
    "I ran the simulation once. Good enough.",
  ],
  grandma: [
    "Sweetheart, that defense looks nervous.",
    "I made tea and saw the future.",
    "The nice team may not be the winning team.",
    "I do not bet, but I do notice things.",
    "Someone is getting humbled before dessert.",
  ],
};
