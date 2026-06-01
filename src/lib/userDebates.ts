import {
  Timestamp,
  collection,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import type { User } from "firebase/auth";
import { db } from "./firebase";

export type DebateSide = "for" | "against";
export type DebateMode = "online" | "offline";

export interface DebateSpeaker {
  id: string;
  name: string;
}

export interface UserDebateRecord {
  id: string;
  topic: string;
  mode: DebateMode;
  winner: DebateSide;
  userSide: DebateSide | null;
  didWin: boolean | null;
  rounds: number;
  durationSeconds: number | null;
  forSpeakers: DebateSpeaker[];
  againstSpeakers: DebateSpeaker[];
  finishedAt: Date;
  points: number;
}

interface SaveDebateInput {
  id: string;
  topic: string;
  mode: DebateMode;
  winner: DebateSide;
  userSide?: DebateSide | null;
  rounds: number;
  durationSeconds?: number | null;
  forSpeakers: DebateSpeaker[];
  againstSpeakers: DebateSpeaker[];
}

function namesIncludeUser(speakers: DebateSpeaker[], user: User) {
  const displayName = user.displayName?.trim().toLowerCase();
  const emailName = user.email?.split("@")[0]?.trim().toLowerCase();
  return speakers.some((speaker) => {
    const name = speaker.name.trim().toLowerCase();
    return name && (name === displayName || name === emailName);
  });
}

export function inferUserSide(
  user: User,
  forSpeakers: DebateSpeaker[],
  againstSpeakers: DebateSpeaker[],
) {
  if (namesIncludeUser(forSpeakers, user)) return "for";
  if (namesIncludeUser(againstSpeakers, user)) return "against";
  return null;
}

export async function saveUserDebate(user: User, input: SaveDebateInput) {
  const userSide =
    input.userSide ?? inferUserSide(user, input.forSpeakers, input.againstSpeakers);
  const didWin = userSide ? userSide === input.winner : null;
  const points = didWin === true ? 100 : didWin === false ? 25 : 50;

  await setDoc(
    doc(db, "users", user.uid, "debates", input.id),
    {
      topic: input.topic,
      mode: input.mode,
      winner: input.winner,
      userSide,
      didWin,
      rounds: input.rounds,
      durationSeconds: input.durationSeconds ?? null,
      forSpeakers: input.forSpeakers,
      againstSpeakers: input.againstSpeakers,
      points,
      finishedAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  );
}

function toDate(value: unknown) {
  if (value instanceof Timestamp) return value.toDate();
  if (value instanceof Date) return value;
  return new Date();
}

export async function loadUserDebates(userId: string): Promise<UserDebateRecord[]> {
  const debateQuery = query(
    collection(db, "users", userId, "debates"),
    orderBy("finishedAt", "desc"),
  );
  const snapshot = await getDocs(debateQuery);
  return snapshot.docs.map((debateDoc) => {
    const data = debateDoc.data();
    return {
      id: debateDoc.id,
      topic: String(data.topic ?? "Untitled debate"),
      mode: data.mode === "online" ? "online" : "offline",
      winner: data.winner === "against" ? "against" : "for",
      userSide:
        data.userSide === "for" || data.userSide === "against" ? data.userSide : null,
      didWin: typeof data.didWin === "boolean" ? data.didWin : null,
      rounds: Number(data.rounds ?? 0),
      durationSeconds:
        typeof data.durationSeconds === "number" ? data.durationSeconds : null,
      forSpeakers: Array.isArray(data.forSpeakers) ? data.forSpeakers : [],
      againstSpeakers: Array.isArray(data.againstSpeakers) ? data.againstSpeakers : [],
      finishedAt: toDate(data.finishedAt),
      points: Number(data.points ?? 0),
    };
  });
}

export interface UserDebateStats {
  totalDebates: number;
  wins: number;
  losses: number;
  winRate: number;
  currentStreak: number;
  points: number;
  resolvedDebates: number;
}

export function getUserDebateStats(debates: UserDebateRecord[]): UserDebateStats {
  const resolved = debates.filter((debate) => debate.didWin !== null);
  const wins = resolved.filter((debate) => debate.didWin).length;
  const losses = resolved.length - wins;
  let currentStreak = 0;

  for (const debate of resolved) {
    if (!debate.didWin) break;
    currentStreak += 1;
  }

  return {
    totalDebates: debates.length,
    wins,
    losses,
    winRate: resolved.length ? Math.round((wins / resolved.length) * 100) : 0,
    currentStreak,
    points: debates.reduce((total, debate) => total + debate.points, 0),
    resolvedDebates: resolved.length,
  };
}

