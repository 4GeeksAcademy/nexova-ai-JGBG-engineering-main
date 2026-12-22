import type {
  Candidate,
  CandidateStatus,
  EnglishLevel,
  SelectionProcess,
  SeniorityLevel,
  Vacancy,
} from "../types/models.js";

export function calculateCandidateScore(
  candidate: Candidate,
  vacancy: Vacancy,
): number {
  const candidateSkills = new Set(
    candidate.skills.map((skill) => skill.trim().toLowerCase()),
  );
  const requiredSkills = new Set(
    vacancy.requiredSkills.map((skill) => skill.trim().toLowerCase()),
  );
  const preferredSkills = new Set(
    vacancy.preferredSkills.map((skill) => skill.trim().toLowerCase()),
  );
  const matchedRequiredSkills = [...requiredSkills].filter((skill) =>
    candidateSkills.has(skill),
  ).length;
  const matchedPreferredSkills = [...preferredSkills].filter(
    (skill) => !requiredSkills.has(skill) && candidateSkills.has(skill),
  ).length;

  let skillsScore = 0;
  if (requiredSkills.size > 0) {
    if (matchedRequiredSkills === requiredSkills.size) {
      skillsScore = 40;
    } else if (matchedRequiredSkills * 2 >= requiredSkills.size) {
      skillsScore = 20;
    }
  }
  skillsScore = Math.min(40, skillsScore + Math.min(20, matchedPreferredSkills * 10));

  let experienceScore = 0;
  if (
    candidate.yearsOfExperience >= vacancy.minYearsExperience &&
    candidate.yearsOfExperience <= vacancy.maxYearsExperience
  ) {
    experienceScore = 20;
  } else {
    const experienceDistance =
      candidate.yearsOfExperience < vacancy.minYearsExperience
        ? vacancy.minYearsExperience - candidate.yearsOfExperience
        : candidate.yearsOfExperience - vacancy.maxYearsExperience;

    if (experienceDistance <= 2) {
      experienceScore = 10;
    }
  }

  const seniorityLevels: SeniorityLevel[] = [
    "Junior",
    "Semi-Senior",
    "Senior",
    "Lead",
    "Executive",
  ];
  const candidateSeniorityIndex = seniorityLevels.indexOf(candidate.seniority);
  const requiredSeniorityIndex = seniorityLevels.indexOf(vacancy.requiredSeniority);
  let seniorityScore = 0;

  if (candidate.seniority === vacancy.requiredSeniority) {
    seniorityScore = 15;
  } else if (
    candidateSeniorityIndex >= 0 &&
    requiredSeniorityIndex >= 0 &&
    Math.abs(candidateSeniorityIndex - requiredSeniorityIndex) === 1
  ) {
    seniorityScore = 7;
  }

  const englishLevels: EnglishLevel[] = [
    "A1",
    "A2",
    "B1",
    "B2",
    "C1",
    "C2",
    "Native",
  ];
  const candidateEnglishIndex = englishLevels.indexOf(candidate.englishLevel);
  const requiredEnglishIndex = englishLevels.indexOf(vacancy.requiredEnglishLevel);
  const englishScore =
    candidateEnglishIndex >= requiredEnglishIndex && candidateEnglishIndex >= 0
      ? 15
      : 0;

  let salaryScore = 0;
  if (
    candidate.expectedSalary >= vacancy.salaryRangeMin &&
    candidate.expectedSalary <= vacancy.salaryRangeMax
  ) {
    salaryScore = 10;
  } else if (
    candidate.expectedSalary > vacancy.salaryRangeMax &&
    candidate.expectedSalary <= vacancy.salaryRangeMax * 1.2
  ) {
    salaryScore = 5;
  }

  return (
    skillsScore +
    experienceScore +
    seniorityScore +
    englishScore +
    salaryScore
  );
}

export function rankCandidatesForVacancy(
  candidates: Candidate[],
  vacancy: Vacancy,
): Array<{ candidate: Candidate; score: number }> {
  return candidates
    .map((candidate) => ({
      candidate,
      score: calculateCandidateScore(candidate, vacancy),
    }))
    .sort((first, second) => second.score - first.score);
}

export function groupCandidatesBySeniority(
  candidates: Candidate[],
): Record<SeniorityLevel, Candidate[]> {
  const groupedCandidates: Record<SeniorityLevel, Candidate[]> = {
    Junior: [],
    "Semi-Senior": [],
    Senior: [],
    Lead: [],
    Executive: [],
  };

  for (const candidate of candidates) {
    groupedCandidates[candidate.seniority].push(candidate);
  }

  return groupedCandidates;
}

export function countCandidatesByStatus(
  candidates: Candidate[],
): Record<CandidateStatus, number> {
  const counts: Record<CandidateStatus, number> = {
    Active: 0,
    "In process": 0,
    Hired: 0,
    Inactive: 0,
  };

  for (const candidate of candidates) {
    counts[candidate.status] += 1;
  }

  return counts;
}

export function calculateAverageSalary(candidates: Candidate[]): number {
  if (candidates.length === 0) {
    return 0;
  }

  const totalExpectedSalary = candidates.reduce(
    (total, candidate) => total + candidate.expectedSalary,
    0,
  );

  return Math.round((totalExpectedSalary / candidates.length) * 100) / 100;
}

export function findTopSkills(
  candidates: Candidate[],
  topN: number,
): Array<{ skill: string; count: number }> {
  if (!Number.isInteger(topN) || topN <= 0) {
    return [];
  }

  const skillCounts = new Map<string, { skill: string; count: number }>();

  for (const candidate of candidates) {
    const candidateSkills = new Set(
      candidate.skills.map((skill) => skill.trim().toLowerCase()),
    );

    for (const normalizedSkill of candidateSkills) {
      if (normalizedSkill.length === 0) {
        continue;
      }

      const currentSkill = skillCounts.get(normalizedSkill);
      if (currentSkill) {
        currentSkill.count += 1;
      } else {
        const displaySkill = candidate.skills.find(
          (skill) => skill.trim().toLowerCase() === normalizedSkill,
        );
        skillCounts.set(normalizedSkill, {
          skill: displaySkill?.trim() ?? normalizedSkill,
          count: 1,
        });
      }
    }
  }

  return [...skillCounts.values()]
    .sort((first, second) => second.count - first.count)
    .slice(0, topN);
}

export function calculateVacancyFillRate(
  processes: SelectionProcess[],
): number {
  if (processes.length === 0) {
    return 0;
  }

  const hiredProcesses = processes.filter((process) => process.stage === "Hired");
  return Math.round((hiredProcesses.length / processes.length) * 10000) / 100;
}