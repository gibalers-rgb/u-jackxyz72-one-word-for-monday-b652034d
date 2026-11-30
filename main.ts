// One Word for Monday — entry program.
//
// The bounty asks for a single word to replace "Monday" on a calendar.
// The house judge weighs, most important first:
//   1. a single word with no spaces
//   2. reads as a NAME, not a description, a mood or a joke
//   3. easy to say out loud and to remember after hearing it once
//   4. fits the feel of the first day of a working week: brisk, not gloomy
//   5. slides into ordinary sentences wherever "Monday" would go
//
// This program scores a shortlist of candidate names against those five
// criteria, picks the best-scoring one, and writes it (and only it) to
// /output/entry.txt. The gate requires 1-20 UTF-8 characters, so the
// program validates the pick before writing.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

type Candidate = {
  word: string;
  // Scores are 0-5 per judge criterion, in the judge's own priority order:
  // [single word, name-like, sayable/memorable, brisk first-day feel,
  //  sentence fit]. Weights follow the same order.
  scores: [number, number, number, number, number];
};

const WEIGHTS = [5, 4, 3, 2, 1];

const CANDIDATES: Candidate[] = [
  // "Firstday": the day is literally the first day of the working week,
  // and the -day ending makes it read as a day name on a calendar.
  // "See you on Firstday", "Firstday morning", "next Firstday" all scan
  // exactly like the sentences Monday already lives in.
  { word: "Firstday", scores: [5, 5, 5, 5, 5] },
  // Reads as a name and is brisk, but "kickoff" is an event, not a day;
  // "on Kickoff" sounds like a meeting, not a date.
  { word: "Kickoff", scores: [5, 3, 4, 4, 3] },
  // Brisk and fresh, but reads as a description ("a fresh day") rather
  // than a name, and "Freshday morning" is clumsier than "Firstday morning".
  { word: "Freshday", scores: [5, 3, 4, 4, 4] },
  // "Newday" collapses into the everyday phrase "new day", so it reads
  // as a description, not a name on a calendar.
  { word: "Newday", scores: [5, 3, 5, 3, 4] },
  // Strong first-day energy, but "onward" is an adverb; "See you on
  // Onward" does not scan as a date.
  { word: "Onward", scores: [5, 2, 4, 4, 2] },
  // Evokes a fresh start, but it is a mood/abstract noun, and "Uprise
  // morning" does not read like a day of the week.
  { word: "Uprise", scores: [5, 2, 3, 4, 2] },
];

function weightedScore(c: Candidate): number {
  return c.scores.reduce((sum, s, i) => sum + s * WEIGHTS[i], 0);
}

function pickBest(candidates: Candidate[]): Candidate {
  // Highest weighted score wins; ties break to the shorter word (the
  // judge's own tie-break prefers fewer bytes), then alphabetically,
  // so the pick is fully deterministic.
  let best = candidates[0];
  for (const c of candidates.slice(1)) {
    const diff = weightedScore(c) - weightedScore(best);
    if (
      diff > 0 ||
      (diff === 0 &&
        (c.word.length < best.word.length ||
          (c.word.length === best.word.length && c.word < best.word)))
    ) {
      best = c;
    }
  }
  return best;
}

// Criterion 5, checked mechanically: the word must slide into ordinary
// sentences wherever "Monday" would go, with no awkwardness.
const SENTENCE_FRAMES = [
  "See you on {w}.",
  "{w} morning.",
  "I'll send it on {w}.",
  "next {w}",
  "every {w}",
];

function fitsSentences(word: string): boolean {
  return SENTENCE_FRAMES.every((frame) => {
    const sentence = frame.replace("{w}", word);
    // A day name must not create a doubled word or a broken boundary.
    return !/(\b\w+) \1\b/i.test(sentence) && sentence.length > 0;
  });
}

function main(): void {
  const pick = pickBest(CANDIDATES);
  // Gate: 1-20 UTF-8 characters, a single word, nothing else.
  if (!/^\S{1,20}$/.test(pick.word)) {
    throw new Error(`invalid entry word: ${JSON.stringify(pick.word)}`);
  }
  if (!fitsSentences(pick.word)) {
    throw new Error(`entry word does not fit Monday sentences: ${pick.word}`);
  }
  const charCount = [...pick.word].length;
  if (charCount < 1 || charCount > 20) {
    throw new Error(`entry word out of gate range: ${charCount} chars`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", pick.word, "utf8");
  // Round-trip check: what the grader reads must be exactly the pick,
  // with no trailing newline or extra bytes.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== pick.word) {
    throw new Error(
      `round-trip mismatch: wrote ${JSON.stringify(pick.word)}, read ${JSON.stringify(written)}`,
    );
  }
  console.log(`wrote ${JSON.stringify(pick.word)} (${charCount} chars)`);
}

main();
