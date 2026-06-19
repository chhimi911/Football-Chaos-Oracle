import { describe, expect, it } from "vitest";
import {
  generatePrediction,
  predictionToText,
} from "@/lib/generatePrediction";

const input = {
  teamA: "Harbor City",
  teamB: "Mountain United",
  groupName: "Sunday Chat",
  oracleTypeId: "spreadsheet",
};

describe("generatePrediction", () => {
  it("returns a deterministic result for the same seed", () => {
    const first = generatePrediction(input, "fixed-seed");
    const second = generatePrediction(input, "fixed-seed");

    expect({ ...first, createdAt: undefined }).toEqual({
      ...second,
      createdAt: undefined,
    });
    expect(Number.isNaN(Date.parse(first.createdAt))).toBe(false);
  });

  it("assigns a winner-only scoreline and required card content", () => {
    const result = generatePrediction(input, "another-seed");

    expect([result.teamA, result.teamB]).toContain(result.winner);
    expect(result.winnerScore).toBeGreaterThan(result.loserScore);
    expect(result.scoreA).not.toBe(result.scoreB);
    expect(result.confidence).toBeGreaterThanOrEqual(61);
    expect(result.confidence).toBeLessThanOrEqual(95);
    expect(result.id).toMatch(/^FCO-[A-Z0-9]{6}$/);
    expect(result.oracleType.id).toBe("spreadsheet");
  });

  it("creates a shareable text summary", () => {
    const text = predictionToText(generatePrediction(input, "summary-seed"));

    expect(text).toContain("Chaos event:");
    expect(text).toContain("Confidence:");
    expect(text).toContain("Unofficial fan-made game.");
  });
});
