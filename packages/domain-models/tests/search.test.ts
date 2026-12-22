import { describe, expect, it } from "vitest";
import { sampleCandidates } from "../src/data/sampleData.js";
import type { Candidate } from "../src/types/models.js";
import { sortCandidatesBySalary } from "../src/utils/collections.js";
import {
  binarySearchCandidateBySalary,
  findCandidateByEmail,
  findCandidateById,
} from "../src/utils/search.js";

describe("candidate search operations", () => {
  it("finds the first candidate with an exact ID and returns null when absent", () => {
    const firstCandidate = sampleCandidates[0];
    const duplicateCandidate: Candidate = {
      ...firstCandidate,
      fullName: "Duplicate candidate",
    };

    expect(
      findCandidateById([firstCandidate, duplicateCandidate], firstCandidate.id),
    ).toBe(firstCandidate);
    expect(findCandidateById(sampleCandidates, "c-2024-0451")).toBeNull();
    expect(findCandidateById(sampleCandidates, "missing-id")).toBeNull();
  });

  it("finds email without case sensitivity and returns the first duplicate", () => {
    const firstCandidate = sampleCandidates[0];
    const duplicateCandidate: Candidate = {
      ...firstCandidate,
      fullName: "Duplicate candidate",
    };

    expect(
      findCandidateByEmail(
        [firstCandidate, duplicateCandidate],
        "MARIA.GONZALEZ@EMAIL.COM",
      ),
    ).toBe(firstCandidate);
    expect(findCandidateByEmail(sampleCandidates, "missing@email.com")).toBeNull();
  });

  it("binary-searches expected salary in an ascending array", () => {
    const sortedCandidates = sortCandidatesBySalary(sampleCandidates, "asc");

    expect(
      sortedCandidates[
        binarySearchCandidateBySalary(sortedCandidates, 4200)
      ].id,
    ).toBe("C-2024-0451");
    expect(binarySearchCandidateBySalary(sortedCandidates, 9999)).toBe(-1);
    expect(binarySearchCandidateBySalary([], 4200)).toBe(-1);
  });

  it("returns any valid matching index when salaries are duplicated", () => {
    const duplicatedSalaryCandidates = [
      { ...sampleCandidates[0], expectedSalary: 3000 },
      { ...sampleCandidates[1], expectedSalary: 3000 },
    ];
    const index = binarySearchCandidateBySalary(
      duplicatedSalaryCandidates,
      3000,
    );

    expect(index).toBeGreaterThanOrEqual(0);
    expect(index).toBeLessThan(duplicatedSalaryCandidates.length);
    expect(duplicatedSalaryCandidates[index].expectedSalary).toBe(3000);
  });
});