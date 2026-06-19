import { describe, expect, it } from "vitest";
import {
  hasValidationErrors,
  validatePredictionInput,
} from "@/lib/validation";

describe("validatePredictionInput", () => {
  it("requires two teams", () => {
    const errors = validatePredictionInput({
      teamA: "",
      teamB: "",
      groupName: "",
      oracleTypeId: "duck",
    });

    expect(errors.teamA).toBeDefined();
    expect(errors.teamB).toBeDefined();
    expect(hasValidationErrors(errors)).toBe(true);
  });

  it("rejects equal team names after trimming and lowercasing", () => {
    const errors = validatePredictionInput({
      teamA: "Harbor City",
      teamB: "  harbor city  ",
      groupName: "",
      oracleTypeId: "duck",
    });

    expect(errors.teamB).toMatch(/different teams/i);
  });

  it("accepts valid input", () => {
    const errors = validatePredictionInput({
      teamA: "Harbor City",
      teamB: "Mountain United",
      groupName: "Sunday Chat",
      oracleTypeId: "grandma",
    });

    expect(errors).toEqual({});
  });
});
