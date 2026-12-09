import { describe, expect, it } from "vitest";
import { sampleCandidates, sampleVacancy } from "../src/data/sampleData.js";
import type { Candidate, Vacancy } from "../src/types/models.js";
import {
  isValidEmail,
  validateCandidate,
  validateVacancy,
} from "../src/utils/validations.js";

describe("isValidEmail", () => {
  it.each(["name@company.com", "first.last+tag@sub.domain.org"])(
    "accepts a basic email: %s",
    (email) => {
      expect(isValidEmail(email)).toBe(true);
    },
  );

  it.each([
    "",
    "name",
    "@company.com",
    "name@.com",
    "name@company.",
    "name@@company.com",
    "name @company.com",
  ])("rejects an invalid email: %s", (email) => {
    expect(isValidEmail(email)).toBe(false);
  });
});

describe("validateCandidate", () => {
  it("accepts an official sample candidate", () => {
    expect(validateCandidate(sampleCandidates[0])).toEqual({ valid: true, errors: [] });
  });

  it.each([0, 50])("accepts the experience boundary %s", (yearsOfExperience) => {
    expect(
      validateCandidate({ ...sampleCandidates[0], yearsOfExperience }).valid,
    ).toBe(true);
  });

  it("reports every official business-rule violation", () => {
    const result = validateCandidate({
      ...sampleCandidates[0],
      yearsOfExperience: 51,
      currentSalary: 0,
      expectedSalary: -1,
      skills: [],
      email: "invalid-email",
      phone: "  ",
    });

    expect(result.valid).toBe(false);
    expect(result.errors).toHaveLength(6);
  });

  it.each([Number.NaN, Number.POSITIVE_INFINITY])(
    "rejects non-finite experience: %s",
    (yearsOfExperience) => {
      const result = validateCandidate({
        ...sampleCandidates[0],
        yearsOfExperience,
      });

      expect(result.valid).toBe(false);
      expect(result.errors).toContain(
        "La experiencia debe ser un número finito entre 0 y 50.",
      );
    },
  );

  it("rejects empty skill text and null runtime input", () => {
    const candidateWithEmptySkill = validateCandidate({
      ...sampleCandidates[0],
      skills: ["  "],
    });
    const nullCandidate = validateCandidate(null as unknown as Candidate);

    expect(candidateWithEmptySkill.valid).toBe(false);
    expect(nullCandidate.valid).toBe(false);
    expect(nullCandidate.errors).toEqual([
      "El candidato debe ser un objeto válido.",
    ]);
  });

  it("rejects a malformed runtime object", () => {
    expect(validateCandidate({} as unknown as Candidate).valid).toBe(false);
  });
});

describe("validateVacancy", () => {
  it("accepts the official sample vacancy", () => {
    expect(validateVacancy(sampleVacancy)).toEqual({ valid: true, errors: [] });
  });

  it("accepts zero experience and an empty preferred-skills array", () => {
    const vacancy = {
      ...sampleVacancy,
      minYearsExperience: 0,
      maxYearsExperience: 0,
      salaryRangeMin: 1,
      salaryRangeMax: 1,
      preferredSkills: [],
    };

    expect(validateVacancy(vacancy).valid).toBe(true);
  });

  it("reports invalid skills, experience and salary ranges", () => {
    const result = validateVacancy({
      ...sampleVacancy,
      requiredSkills: [],
      minYearsExperience: -1,
      maxYearsExperience: -2,
      salaryRangeMin: 7000,
      salaryRangeMax: 6000,
    });

    expect(result.valid).toBe(false);
    expect(result.errors).toContain(
      "La vacante debe tener al menos una habilidad requerida no vacía.",
    );
    expect(result.errors).toContain(
      "La experiencia mínima debe ser un número finito igual o mayor que 0.",
    );
    expect(result.errors).toContain(
      "La experiencia máxima no puede ser menor que la mínima.",
    );
    expect(result.errors).toContain(
      "El salario máximo no puede ser menor que el mínimo.",
    );
  });

  it("rejects non-finite salary and null runtime input", () => {
    const invalidSalary = validateVacancy({
      ...sampleVacancy,
      salaryRangeMin: Number.NaN,
    });
    const nullVacancy = validateVacancy(null as unknown as Vacancy);

    expect(invalidSalary.valid).toBe(false);
    expect(nullVacancy.valid).toBe(false);
    expect(nullVacancy.errors).toEqual([
      "La vacante debe ser un objeto válido.",
    ]);
  });

  it("rejects a non-positive salary minimum and malformed runtime object", () => {
    const invalidSalary = validateVacancy({
      ...sampleVacancy,
      salaryRangeMin: 0,
    });

    expect(invalidSalary.valid).toBe(false);
    expect(invalidSalary.errors).toContain(
      "El salario mínimo debe ser un número finito mayor que 0.",
    );
    expect(validateVacancy({} as unknown as Vacancy).valid).toBe(false);
  });
});