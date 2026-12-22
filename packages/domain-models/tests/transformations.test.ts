import { describe, expect, it } from "vitest";
import { sampleCandidates, sampleVacancy } from "../src/data/sampleData.js";
import type { Candidate, SelectionProcess, Vacancy } from "../src/types/models.js";
import {
  calculateAverageSalary,
  calculateCandidateScore,
  calculateVacancyFillRate,
  countCandidatesByStatus,
  findTopSkills,
  groupCandidatesBySeniority,
  rankCandidatesForVacancy,
} from "../src/utils/transformations.js";

describe("calculateCandidateScore", () => {
  it("returns the authorized scores for the official candidates", () => {
    expect(sampleCandidates.map((candidate) =>
      calculateCandidateScore(candidate, sampleVacancy),
    )).toEqual([82, 10, 100]);
  });

  it("normalizes and deduplicates skills and does not award overlap twice", () => {
    const candidate = {
      ...sampleCandidates[0],
      skills: [...sampleCandidates[0].skills, " typescript ", "POSTGRESQL"],
    };
    const vacancy = {
      ...sampleVacancy,
      requiredSkills: ["typescript", " React ", "NODE.JS", "Node.js"],
      preferredSkills: [" PostgreSQL ", "postgresql", "DOCKER"],
    };

    expect(calculateCandidateScore(candidate, vacancy)).toBe(82);
  });

  it("applies the fractional experience and 20-percent salary boundaries", () => {
    const candidateWithTwoYearsOut = {
      ...sampleCandidates[1],
      yearsOfExperience: 2,
    };
    const candidateWithThreeYearsOut = {
      ...sampleCandidates[1],
      yearsOfExperience: 1,
    };

    expect(
      calculateCandidateScore(candidateWithTwoYearsOut, sampleVacancy),
    ).toBe(10);
    expect(
      calculateCandidateScore(candidateWithThreeYearsOut, sampleVacancy),
    ).toBe(0);
    expect(
      calculateCandidateScore(
        { ...sampleCandidates[2], expectedSalary: 8400 },
        sampleVacancy,
      ),
    ).toBe(95);
    expect(
      calculateCandidateScore(
        { ...sampleCandidates[2], expectedSalary: 8400.01 },
        sampleVacancy,
      ),
    ).toBe(90);
  });

  it("does not mutate candidate or vacancy objects", () => {
    const candidate: Candidate = {
      ...sampleCandidates[0],
      skills: [...sampleCandidates[0].skills],
    };
    const vacancy: Vacancy = {
      ...sampleVacancy,
      requiredSkills: [...sampleVacancy.requiredSkills],
      preferredSkills: [...sampleVacancy.preferredSkills],
    };
    const candidateBefore = structuredClone(candidate);
    const vacancyBefore = structuredClone(vacancy);

    calculateCandidateScore(candidate, vacancy);

    expect(candidate).toEqual(candidateBefore);
    expect(vacancy).toEqual(vacancyBefore);
  });
});

describe("rankCandidatesForVacancy", () => {
  it("ranks candidates by descending score and preserves tie order", () => {
    const tiedCandidates = [
      sampleCandidates[0],
      { ...sampleCandidates[0], id: "C-TIE-2", fullName: "Second tie" },
      sampleCandidates[2],
    ];
    const ranking = rankCandidatesForVacancy(tiedCandidates, sampleVacancy);

    expect(ranking.map((entry) => entry.candidate.id)).toEqual([
      "C-2024-0453",
      "C-2024-0451",
      "C-TIE-2",
    ]);
    expect(ranking.map((entry) => entry.score)).toEqual([100, 82, 82]);
    expect(tiedCandidates.map((candidate) => candidate.id)).toEqual([
      "C-2024-0451",
      "C-TIE-2",
      "C-2024-0453",
    ]);
  });
});

describe("groupCandidatesBySeniority", () => {
  it("includes every official seniority category", () => {
    expect(groupCandidatesBySeniority(sampleCandidates)).toEqual({
      Junior: [sampleCandidates[1]],
      "Semi-Senior": [sampleCandidates[0]],
      Senior: [sampleCandidates[2]],
      Lead: [],
      Executive: [],
    });
    expect(groupCandidatesBySeniority([])).toEqual({
      Junior: [],
      "Semi-Senior": [],
      Senior: [],
      Lead: [],
      Executive: [],
    });
  });
});

describe("countCandidatesByStatus", () => {
  it("includes every official status", () => {
    expect(countCandidatesByStatus(sampleCandidates)).toEqual({
      Active: 3,
      "In process": 0,
      Hired: 0,
      Inactive: 0,
    });
  });
});

describe("calculateAverageSalary", () => {
  it("averages expected salaries and rounds to two decimals", () => {
    expect(calculateAverageSalary(sampleCandidates)).toBe(4500);
    expect(
      calculateAverageSalary([
        { ...sampleCandidates[0], expectedSalary: 1 },
        { ...sampleCandidates[1], expectedSalary: 1 },
        { ...sampleCandidates[2], expectedSalary: 2 },
      ]),
    ).toBe(1.33);
  });

  it("returns zero for an empty list", () => {
    expect(calculateAverageSalary([])).toBe(0);
  });
});

describe("findTopSkills", () => {
  it("counts each normalized skill once per candidate and keeps tie order", () => {
    const candidates = [
      { ...sampleCandidates[0], skills: [" TypeScript", "typescript ", "React"] },
      { ...sampleCandidates[1], skills: ["React", " TypeScript "] },
    ];

    expect(findTopSkills(candidates, 2)).toEqual([
      { skill: "TypeScript", count: 2 },
      { skill: "React", count: 2 },
    ]);
  });

  it("returns an empty list for invalid topN", () => {
    expect(findTopSkills(sampleCandidates, 0)).toEqual([]);
    expect(findTopSkills(sampleCandidates, -1)).toEqual([]);
    expect(findTopSkills(sampleCandidates, 1.5)).toEqual([]);
    expect(findTopSkills(sampleCandidates, Number.POSITIVE_INFINITY)).toEqual([]);
  });
});

describe("calculateVacancyFillRate", () => {
  it("calculates and rounds the percentage of hired processes", () => {
    const syntheticProcesses: SelectionProcess[] = [
      {
        id: "SP-SYNTHETIC-1",
        candidateId: sampleCandidates[0].id,
        vacancyId: sampleVacancy.id,
        stage: "Hired",
        score: 100,
        notes: "Synthetic test record",
        createdAt: new Date("2026-01-01T00:00:00Z"),
        updatedAt: new Date("2026-01-02T00:00:00Z"),
      },
      {
        id: "SP-SYNTHETIC-2",
        candidateId: sampleCandidates[1].id,
        vacancyId: sampleVacancy.id,
        stage: "Interview",
        score: 50,
        notes: "Synthetic test record",
        createdAt: new Date("2026-01-01T00:00:00Z"),
        updatedAt: new Date("2026-01-02T00:00:00Z"),
      },
      {
        id: "SP-SYNTHETIC-3",
        candidateId: sampleCandidates[2].id,
        vacancyId: sampleVacancy.id,
        stage: "Rejected",
        score: 40,
        notes: "Synthetic test record",
        createdAt: new Date("2026-01-01T00:00:00Z"),
        updatedAt: new Date("2026-01-02T00:00:00Z"),
      },
    ];

    expect(calculateVacancyFillRate(syntheticProcesses)).toBe(33.33);
  });

  it("returns zero for an empty list", () => {
    expect(calculateVacancyFillRate([])).toBe(0);
  });
});