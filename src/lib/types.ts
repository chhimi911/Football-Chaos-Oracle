export type AgedStatus = "unset" | "aged-well" | "aged-terribly";

export type OracleType = {
  id: string;
  name: string;
  emoji: string;
  description: string;
  voice: string;
};

export type PredictionInput = {
  teamA: string;
  teamB: string;
  groupName?: string;
  oracleTypeId: string;
};

export type PredictionResult = {
  id: string;
  createdAt: string;
  teamA: string;
  teamB: string;
  groupName?: string;
  winner: string;
  loser: string;
  scoreA: number;
  scoreB: number;
  winnerScore: number;
  loserScore: number;
  confidence: number;
  confidenceLabel: string;
  chaosEvent: string;
  losingExcuse: string;
  oracleQuote: string;
  oracleType: OracleType;
  agedStatus: AgedStatus;
};
