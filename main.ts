// Funniest Loading Screen Tip for Real Life Wins
//
// A bank of nine original loading-screen tips for surviving everyday
// adult life, each scored against the published judge brief, in order:
//   1. a single sentence of at most 25 words that works as a loading
//      screen tip about surviving everyday adult life;
//   2. its laugh comes from a small, familiar adult chore or indignity,
//      not a generic joke about being tired or busy;
//   3. it turns once, cleanly, landing on a first read;
//   4. it keeps the loading-screen voice: second person, short, with a
//      touch of fake helpfulness;
//   5. it holds up read again, quotable enough to send to a friend.
// The highest-scoring line is written to /output/entry.txt (override
// the directory with OUTPUT_DIR for local runs). Deterministic, Node
// standard library only, no network, no input.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = {
  line: string;
  // How specific and familiar the adult chore or indignity is (0-5).
  chore: number;
  // How cleanly the single turn lands on a first read (0-5).
  turn: number;
  // How quotable it stays on a second read (0-5).
  quotable: number;
};

const CANDIDATES: Candidate[] = [
  {
    line: "Tip: Fold your laundry chair's clothes before they evolve; you are not its landlord, you are its final boss.",
    chore: 5,
    turn: 5,
    quotable: 5,
  },
  {
    line: "Tip: Buy toilet paper before your last roll becomes a household boss fight with no save point.",
    chore: 5,
    turn: 4,
    quotable: 5,
  },
  {
    line: "Tip: The dishes you soak overnight are not marinating; they are forming a union against you.",
    chore: 5,
    turn: 5,
    quotable: 4,
  },
  {
    line: "Tip: Check your bank balance before payday optimism spends the money your rent already claimed.",
    chore: 4,
    turn: 4,
    quotable: 4,
  },
  {
    line: "Tip: Reply 'per my last email' only after checking your last email actually said the thing.",
    chore: 4,
    turn: 4,
    quotable: 4,
  },
  {
    line: "Tip: Unsubscribe from one mailing list today; your inbox refills overnight like it pays rent there.",
    chore: 4,
    turn: 3,
    quotable: 3,
  },
  {
    line: "Tip: Fit the sheet one corner at a time; wrestling your bedding only teaches it your weaknesses.",
    chore: 4,
    turn: 4,
    quotable: 3,
  },
  {
    line: "Tip: Eat Sunday's meal-prep chicken by Thursday, before it starts charging you rent in the fridge.",
    chore: 4,
    turn: 4,
    quotable: 3,
  },
  {
    line: "Tip: Mute the group chat, not your alarm; one sends memes at midnight, the other gets you to rent day.",
    chore: 3,
    turn: 4,
    quotable: 4,
  },
];

const IMPERATIVES = new Set([
  "fold", "buy", "check", "reply", "unsubscribe", "fit", "eat", "mute",
]);
const GAME_VOICE = ["boss", "save point", "level", "quest", "respawn"];

function words(line: string): string[] {
  return line.toLowerCase().replace(/[^a-z0-9' ]/g, " ").split(/\s+/).filter(Boolean);
}

function isSingleSentence(line: string): boolean {
  // One terminal full stop, and no sentence-ending punctuation before it.
  // ("3 a.m." style abbreviations would break this, so such a line is
  // penalised rather than trusted to read as one sentence.)
  const body = line.trim();
  if (!body.endsWith(".")) return false;
  return !/[.!?]/.test(body.slice(0, -1));
}

function score(c: Candidate): number {
  const ws = words(c.line);
  const lower = c.line.toLowerCase();
  let s = 0;

  // Criterion 1: on-subject loading-screen tip, one sentence, <=25 words.
  if (lower.startsWith("tip:")) s += 6;
  if (isSingleSentence(c.line)) s += 6;
  if (ws.length <= 25) s += 6;
  if (c.line.length >= 1 && c.line.length <= 160) s += 4;

  // Criterion 2: a small, familiar adult chore or indignity.
  s += c.chore * 4;

  // Criterion 3: one clean turn.
  s += c.turn * 4;
  if (/\b(before|not|only|already)\b/.test(lower)) s += 2;

  // Criterion 4: loading-screen voice - second person, short, and a
  // fake-helpful imperative opening.
  const secondPerson = ws.filter((w) => w === "you" || w === "your").length;
  s += Math.min(secondPerson, 3) * 3;
  const firstVerb = ws[1] ?? "";
  if (IMPERATIVES.has(firstVerb)) s += 4;
  if (GAME_VOICE.some((g) => lower.includes(g))) s += 3;
  // A one-breath sweet spot: long enough for a turn, short enough to
  // read while a progress bar crawls.
  if (ws.length >= 13 && ws.length <= 20) s += 4;
  else if (ws.length >= 10 && ws.length <= 23) s += 2;

  // Criterion 5: quotable on a second read.
  s += c.quotable * 3;

  return s;
}

function pick(): Candidate {
  let best = CANDIDATES[0];
  let bestScore = score(best);
  for (const c of CANDIDATES.slice(1)) {
    const s = score(c);
    // Strictly greater wins, so ties keep the earlier bank entry and
    // the result is byte-identical on every run.
    if (s > bestScore) {
      best = c;
      bestScore = s;
    }
  }
  return best;
}

const winner = pick();
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), winner.line + "\n", "utf8");
console.log(winner.line);
