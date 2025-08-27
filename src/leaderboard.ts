export type LeaderboardEntry = {
  name: string;
  score: number;
  at: number; // timestamp
};

const STORAGE_KEY = "ts-game:leaderboard";
const MAX_ENTRIES = 5;

export function loadLeaderboard(): LeaderboardEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as LeaderboardEntry[];
    return normalize(sortAndTrim(parsed));
  } catch {
    return [];
  }
}

export function saveLeaderboard(entries: LeaderboardEntry[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sortAndTrim(entries)));
  } catch {
    // ignore
  }
}

export function submitScore(score: number, name: string = "YOU"): LeaderboardEntry[] {
  const list = loadLeaderboard();
  list.push({ name, score, at: Date.now() });
  const updated = sortAndTrim(list);
  saveLeaderboard(updated);
  return updated;
}

export function formatLeaderboard(entries: LeaderboardEntry[]): string {
  if (entries.length === 0) return "Leaderboard: —";
  const rows = entries
    .slice(0, MAX_ENTRIES)
    .map((e, i) => `${i + 1}. ${e.name} — ${e.score}`)
    .join("  |  ");
  return `Leaderboard: ${rows}`;
}

function sortAndTrim(entries: LeaderboardEntry[]): LeaderboardEntry[] {
  return entries
    .slice()
    .sort((a, b) => b.score - a.score || a.at - b.at)
    .slice(0, MAX_ENTRIES);
}

function normalize(entries: LeaderboardEntry[]): LeaderboardEntry[] {
  return entries.map(e => ({ name: String(e.name || "???").slice(0, 12), score: Number(e.score) | 0, at: Number(e.at) || Date.now() }));
}



