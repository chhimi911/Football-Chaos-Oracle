import {
  CHAOS_EVENTS,
  CONFIDENCE_LABELS,
  LOSING_EXCUSES,
  ORACLE_QUOTES,
  ORACLES,
  SCORELINES,
} from "@/lib/oracleData";
import type { PredictionInput, PredictionResult } from "@/lib/types";

type RandomSource = () => number;

function hashText(value: string): number {
  let hash = 2166136261;

  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }

  return hash >>> 0;
}

export function createSeededRandom(seed: string): RandomSource {
  let state = hashText(seed) || 1;

  return () => {
    state += 0x6d2b79f5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function pickOne<T>(items: readonly T[], random: RandomSource): T {
  return items[Math.floor(random() * items.length)];
}

function createReceiptId(random: RandomSource): string {
  const value = Math.floor(random() * 36 ** 6)
    .toString(36)
    .padStart(6, "0")
    .toUpperCase();

  return `FCO-${value}`;
}

export function generatePrediction(
  input: PredictionInput,
  seed = `${Date.now()}-${Math.random()}`,
): PredictionResult {
  const random = createSeededRandom(
    `${input.teamA}|${input.teamB}|${input.groupName ?? ""}|${input.oracleTypeId}|${seed}`,
  );
  const teamA = input.teamA.trim();
  const teamB = input.teamB.trim();
  const groupName = input.groupName?.trim() || undefined;
  const oracleType =
    ORACLES.find((oracle) => oracle.id === input.oracleTypeId) ?? ORACLES[0];
  const teamAWins = random() >= 0.5;
  const winner = teamAWins ? teamA : teamB;
  const loser = teamAWins ? teamB : teamA;
  const [winnerScore, loserScore] = pickOne(SCORELINES, random);
  const scoreA = teamAWins ? winnerScore : loserScore;
  const scoreB = teamAWins ? loserScore : winnerScore;
  const confidence = 61 + Math.floor(random() * 35);

  return {
    id: createReceiptId(random),
    createdAt: new Date().toISOString(),
    teamA,
    teamB,
    groupName,
    winner,
    loser,
    scoreA,
    scoreB,
    winnerScore,
    loserScore,
    confidence,
    confidenceLabel: pickOne(CONFIDENCE_LABELS, random),
    chaosEvent: pickOne(CHAOS_EVENTS, random),
    losingExcuse: pickOne(LOSING_EXCUSES, random),
    oracleQuote: pickOne(ORACLE_QUOTES[oracleType.id], random),
    oracleType,
    agedStatus: "unset",
  };
}

export function predictionToText(result: PredictionResult): string {
  return `${result.oracleType.emoji} ${result.oracleType.name} predicts: ${result.winner} beat ${result.loser} ${result.winnerScore}-${result.loserScore}.

Chaos event: ${result.chaosEvent}
Excuse: ${result.losingExcuse}
Confidence: ${result.confidence}% ${result.confidenceLabel}
Receipt: ${result.id}

Unofficial fan-made game. For entertainment only.`;
}
