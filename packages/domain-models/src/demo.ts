import {
  sampleCandidates,
  sampleVacancy,
} from "./data/sampleData.js";
import type { SelectionProcess } from "./types/models.js";
import {
  filterCandidatesByAvailability,
  filterCandidatesBySeniority,
  filterCandidatesBySkills,
  sortCandidatesByExperience,
  sortCandidatesBySalary,
} from "./utils/collections.js";
import {
  binarySearchCandidateBySalary,
  findCandidateByEmail,
  findCandidateById,
} from "./utils/search.js";
import {
  calculateAverageSalary,
  calculateCandidateScore,
  calculateVacancyFillRate,
  countCandidatesByStatus,
  findTopSkills,
  groupCandidatesBySeniority,
  rankCandidatesForVacancy,
} from "./utils/transformations.js";
import {
  isValidEmail,
  validateCandidate,
  validateVacancy,
} from "./utils/validations.js";

const candidateNames = (candidateIds: string[]) =>
  sampleCandidates
    .filter((candidate) => candidateIds.includes(candidate.id))
    .map((candidate) => candidate.fullName);

console.log("Nexova Solutions: demo del motor de dominio");
console.log(
  "filterCandidatesBySkills:",
  candidateNames(
    filterCandidatesBySkills(sampleCandidates, ["typescript", "react"]).map(
      (candidate) => candidate.id,
    ),
  ),
);
console.log(
  "filterCandidatesBySeniority:",
  candidateNames(
    filterCandidatesBySeniority(sampleCandidates, "Senior").map(
      (candidate) => candidate.id,
    ),
  ),
);
console.log(
  "filterCandidatesByAvailability:",
  candidateNames(
    filterCandidatesByAvailability(sampleCandidates, ["Immediate", "1 month"]).map(
      (candidate) => candidate.id,
    ),
  ),
);
console.log(
  "sortCandidatesBySalary asc:",
  sortCandidatesBySalary(sampleCandidates, "asc").map(
    (candidate) => `${candidate.fullName}: ${candidate.expectedSalary}`,
  ),
);
console.log(
  "sortCandidatesBySalary desc:",
  sortCandidatesBySalary(sampleCandidates, "desc").map(
    (candidate) => `${candidate.fullName}: ${candidate.expectedSalary}`,
  ),
);
console.log(
  "sortCandidatesByExperience asc:",
  sortCandidatesByExperience(sampleCandidates, "asc").map(
    (candidate) => `${candidate.fullName}: ${candidate.yearsOfExperience}`,
  ),
);
console.log(
  "sortCandidatesByExperience desc:",
  sortCandidatesByExperience(sampleCandidates, "desc").map(
    (candidate) => `${candidate.fullName}: ${candidate.yearsOfExperience}`,
  ),
);
console.log(
  "findCandidateById:",
  findCandidateById(sampleCandidates, "C-2024-0451")?.fullName ?? null,
);
console.log(
  "findCandidateByEmail:",
  findCandidateByEmail(sampleCandidates, "MARIA.GONZALEZ@EMAIL.COM")?.fullName ??
    null,
);
const candidatesSortedBySalary = sortCandidatesBySalary(sampleCandidates, "asc");
console.log(
  "binarySearchCandidateBySalary (4200):",
  binarySearchCandidateBySalary(candidatesSortedBySalary, 4200),
);
console.log(
  "calculateCandidateScore:",
  sampleCandidates.map((candidate) => ({
    candidate: candidate.fullName,
    score: calculateCandidateScore(candidate, sampleVacancy),
  })),
);
console.log(
  "rankCandidatesForVacancy:",
  rankCandidatesForVacancy(sampleCandidates, sampleVacancy).map(
    ({ candidate, score }) => `${candidate.fullName}: ${score}`,
  ),
);
const candidatesBySeniority = groupCandidatesBySeniority(sampleCandidates);
console.log("groupCandidatesBySeniority:", {
  Junior: candidateNames(candidatesBySeniority.Junior.map((candidate) => candidate.id)),
  "Semi-Senior": candidateNames(
    candidatesBySeniority["Semi-Senior"].map((candidate) => candidate.id),
  ),
  Senior: candidateNames(candidatesBySeniority.Senior.map((candidate) => candidate.id)),
  Lead: candidateNames(candidatesBySeniority.Lead.map((candidate) => candidate.id)),
  Executive: candidateNames(
    candidatesBySeniority.Executive.map((candidate) => candidate.id),
  ),
});
console.log("countCandidatesByStatus:", countCandidatesByStatus(sampleCandidates));
console.log("calculateAverageSalary:", calculateAverageSalary(sampleCandidates));
console.log("findTopSkills:", findTopSkills(sampleCandidates, 5));

// Synthetic demonstration records; the official briefing does not include processes.
const syntheticProcesses: SelectionProcess[] = [
  {
    id: "SP-DEMO-001",
    candidateId: sampleCandidates[0].id,
    vacancyId: sampleVacancy.id,
    stage: "Hired",
    score: calculateCandidateScore(sampleCandidates[0], sampleVacancy),
    notes: "Synthetic demonstration data",
    createdAt: new Date("2026-01-01T00:00:00Z"),
    updatedAt: new Date("2026-01-02T00:00:00Z"),
  },
  {
    id: "SP-DEMO-002",
    candidateId: sampleCandidates[1].id,
    vacancyId: sampleVacancy.id,
    stage: "Interview",
    score: calculateCandidateScore(sampleCandidates[1], sampleVacancy),
    notes: "Synthetic demonstration data",
    createdAt: new Date("2026-01-01T00:00:00Z"),
    updatedAt: new Date("2026-01-02T00:00:00Z"),
  },
  {
    id: "SP-DEMO-003",
    candidateId: sampleCandidates[2].id,
    vacancyId: sampleVacancy.id,
    stage: "Rejected",
    score: calculateCandidateScore(sampleCandidates[2], sampleVacancy),
    notes: "Synthetic demonstration data",
    createdAt: new Date("2026-01-01T00:00:00Z"),
    updatedAt: new Date("2026-01-02T00:00:00Z"),
  },
];
console.log("calculateVacancyFillRate (datos sintéticos):", calculateVacancyFillRate(syntheticProcesses));
console.log("validateCandidate:", validateCandidate(sampleCandidates[0]));
console.log("validateVacancy:", validateVacancy(sampleVacancy));
console.log("isValidEmail:", isValidEmail("maria.gonzalez@email.com"));
