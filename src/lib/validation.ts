import type { PredictionInput } from "@/lib/types";

export type ValidationErrors = Partial<
  Record<"teamA" | "teamB" | "groupName" | "oracleTypeId", string>
>;

export function validatePredictionInput(
  input: PredictionInput,
): ValidationErrors {
  const errors: ValidationErrors = {};
  const teamA = input.teamA.trim();
  const teamB = input.teamB.trim();
  const groupName = input.groupName?.trim() ?? "";

  if (!teamA) {
    errors.teamA = "Enter the first team.";
  } else if (teamA.length > 30) {
    errors.teamA = "Keep team names to 30 characters or fewer.";
  }

  if (!teamB) {
    errors.teamB = "Enter the second team.";
  } else if (teamB.length > 30) {
    errors.teamB = "Keep team names to 30 characters or fewer.";
  }

  if (teamA && teamB && teamA.toLocaleLowerCase() === teamB.toLocaleLowerCase()) {
    errors.teamB = "The oracle needs two different teams.";
  }

  if (groupName.length > 40) {
    errors.groupName = "Keep the group name to 40 characters or fewer.";
  }

  if (!input.oracleTypeId) {
    errors.oracleTypeId = "Choose an oracle.";
  }

  return errors;
}

export function hasValidationErrors(errors: ValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}
