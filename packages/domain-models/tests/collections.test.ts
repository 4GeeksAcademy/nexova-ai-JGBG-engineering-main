import { describe, expect, it } from "vitest";
import { sampleCandidates } from "../src/data/sampleData.js";
import {
  filterCandidatesByAvailability,
  filterCandidatesBySeniority,
  filterCandidatesBySkills,
  sortCandidatesByExperience,
  sortCandidatesBySalary,
} from "../src/utils/collections.js";

describe("candidate collection operations", () => {
  it("filters by all required skills without case sensitivity", () => {
    const result = filterCandidatesBySkills(sampleCandidates, [
      "typescript",
      "react",
    ]);

    expect(result.map((candidate) => candidate.id)).toEqual(["C-2024-0451"]);
  });

  it("returns a new array containing everyone when required skills are empty", () => {
    const result = filterCandidatesBySkills(sampleCandidates, []);

    expect(result).toEqual(sampleCandidates);
    expect(result).not.toBe(sampleCandidates);
  });

  it("filters by exact seniority", () => {
    expect(
      filterCandidatesBySeniority(sampleCandidates, "Senior").map(
        (candidate) => candidate.id,
      ),
    ).toEqual(["C-2024-0453"]);
  });

  it("matches any requested availability and returns no candidates for an empty list", () => {
    expect(
      filterCandidatesByAvailability(sampleCandidates, ["Immediate", "1 month"])
        .map((candidate) => candidate.id),
    ).toEqual(["C-2024-0451", "C-2024-0452"]);
    expect(filterCandidatesByAvailability(sampleCandidates, [])).toEqual([]);
  });

  it("sorts expected salary in both directions without changing the input", () => {
    const originalIds = sampleCandidates.map((candidate) => candidate.id);

    expect(
      sortCandidatesBySalary(sampleCandidates, "asc").map(
        (candidate) => candidate.id,
      ),
    ).toEqual(["C-2024-0452", "C-2024-0451", "C-2024-0453"]);
    expect(
      sortCandidatesBySalary(sampleCandidates, "desc").map(
        (candidate) => candidate.id,
      ),
    ).toEqual(["C-2024-0453", "C-2024-0451", "C-2024-0452"]);
    expect(sampleCandidates.map((candidate) => candidate.id)).toEqual(originalIds);
  });

  it("sorts experience and preserves the input order for ties", () => {
    const tiedCandidates = [
      { ...sampleCandidates[0], yearsOfExperience: 5 },
      { ...sampleCandidates[1], yearsOfExperience: 5 },
      sampleCandidates[2],
    ];
    const originalIds = tiedCandidates.map((candidate) => candidate.id);

    expect(
      sortCandidatesByExperience(tiedCandidates, "asc").map(
        (candidate) => candidate.id,
      ),
    ).toEqual(["C-2024-0451", "C-2024-0452", "C-2024-0453"]);
    expect(
      sortCandidatesByExperience(tiedCandidates, "desc").map(
        (candidate) => candidate.id,
      ),
    ).toEqual(["C-2024-0453", "C-2024-0451", "C-2024-0452"]);
    expect(tiedCandidates.map((candidate) => candidate.id)).toEqual(originalIds);
  });
});