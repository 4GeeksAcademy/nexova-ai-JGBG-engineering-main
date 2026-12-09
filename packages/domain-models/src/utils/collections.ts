import type {
  AvailabilityStatus,
  Candidate,
  SeniorityLevel,
} from "../types/models.js";

export function filterCandidatesBySkills(
  candidates: Candidate[],
  requiredSkills: string[],
): Candidate[] {
  return candidates.filter((candidate) =>
    requiredSkills.every((requiredSkill) =>
      candidate.skills.some(
        (skill) => skill.toLowerCase() === requiredSkill.toLowerCase(),
      ),
    ),
  );
}

export function filterCandidatesBySeniority(
  candidates: Candidate[],
  seniority: SeniorityLevel,
): Candidate[] {
  return candidates.filter((candidate) => candidate.seniority === seniority);
}

export function filterCandidatesByAvailability(
  candidates: Candidate[],
  availability: AvailabilityStatus[],
): Candidate[] {
  return candidates.filter((candidate) =>
    availability.includes(candidate.availability),
  );
}

export function sortCandidatesBySalary(
  candidates: Candidate[],
  order: "asc" | "desc",
): Candidate[] {
  const direction = order === "asc" ? 1 : -1;

  return [...candidates].sort(
    (first, second) =>
      direction * (first.expectedSalary - second.expectedSalary),
  );
}

export function sortCandidatesByExperience(
  candidates: Candidate[],
  order: "asc" | "desc",
): Candidate[] {
  const direction = order === "asc" ? 1 : -1;

  return [...candidates].sort(
    (first, second) =>
      direction * (first.yearsOfExperience - second.yearsOfExperience),
  );
}