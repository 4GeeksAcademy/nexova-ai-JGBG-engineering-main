import type { Candidate, Vacancy } from "../types/models.js";

export function validateCandidate(
  candidate: Candidate,
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (
    candidate === null ||
    typeof candidate !== "object" ||
    Array.isArray(candidate)
  ) {
    return { valid: false, errors: ["El candidato debe ser un objeto válido."] };
  }

  if (typeof candidate.id !== "string" || candidate.id.trim().length === 0) {
    errors.push("El ID del candidato debe ser un texto no vacío.");
  }
  if (
    typeof candidate.fullName !== "string" ||
    candidate.fullName.trim().length === 0
  ) {
    errors.push("El nombre del candidato debe ser un texto no vacío.");
  }
  if (
    typeof candidate.email !== "string" ||
    !isValidEmail(candidate.email)
  ) {
    errors.push("El email debe tener un formato válido.");
  }
  if (
    typeof candidate.phone !== "string" ||
    candidate.phone.trim().length === 0
  ) {
    errors.push("El teléfono no puede estar vacío.");
  }
  if (
    typeof candidate.yearsOfExperience !== "number" ||
    !Number.isFinite(candidate.yearsOfExperience) ||
    candidate.yearsOfExperience < 0 ||
    candidate.yearsOfExperience > 50
  ) {
    errors.push("La experiencia debe ser un número finito entre 0 y 50.");
  }
  if (
    !Array.isArray(candidate.skills) ||
    candidate.skills.length === 0 ||
    candidate.skills.some(
      (skill) => typeof skill !== "string" || skill.trim().length === 0,
    )
  ) {
    errors.push("El candidato debe tener al menos una habilidad no vacía.");
  }
  if (
    !["A1", "A2", "B1", "B2", "C1", "C2", "Native"].includes(
      candidate.englishLevel,
    )
  ) {
    errors.push("El nivel de inglés no es válido.");
  }
  if (
    !["Junior", "Semi-Senior", "Senior", "Lead", "Executive"].includes(
      candidate.seniority,
    )
  ) {
    errors.push("El nivel de seniority no es válido.");
  }
  if (
    typeof candidate.currentSalary !== "number" ||
    !Number.isFinite(candidate.currentSalary) ||
    candidate.currentSalary <= 0
  ) {
    errors.push("El salario actual debe ser un número finito mayor que 0.");
  }
  if (
    typeof candidate.expectedSalary !== "number" ||
    !Number.isFinite(candidate.expectedSalary) ||
    candidate.expectedSalary <= 0
  ) {
    errors.push("El salario esperado debe ser un número finito mayor que 0.");
  }
  if (
    !["Immediate", "2 weeks", "1 month", "Not available"].includes(
      candidate.availability,
    )
  ) {
    errors.push("La disponibilidad no es válida.");
  }
  if (
    typeof candidate.location !== "string" ||
    candidate.location.trim().length === 0
  ) {
    errors.push("La ubicación debe ser un texto no vacío.");
  }
  if (typeof candidate.remoteOnly !== "boolean") {
    errors.push("remoteOnly debe ser un valor booleano.");
  }
  if (!["Active", "In process", "Hired", "Inactive"].includes(candidate.status)) {
    errors.push("El estado del candidato no es válido.");
  }

  return { valid: errors.length === 0, errors };
}

export function validateVacancy(
  vacancy: Vacancy,
): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (
    vacancy === null ||
    typeof vacancy !== "object" ||
    Array.isArray(vacancy)
  ) {
    return { valid: false, errors: ["La vacante debe ser un objeto válido."] };
  }

  if (typeof vacancy.id !== "string" || vacancy.id.trim().length === 0) {
    errors.push("El ID de la vacante debe ser un texto no vacío.");
  }
  if (typeof vacancy.title !== "string" || vacancy.title.trim().length === 0) {
    errors.push("El título de la vacante debe ser un texto no vacío.");
  }
  if (
    typeof vacancy.companyName !== "string" ||
    vacancy.companyName.trim().length === 0
  ) {
    errors.push("El nombre de la empresa debe ser un texto no vacío.");
  }
  if (
    !Array.isArray(vacancy.requiredSkills) ||
    vacancy.requiredSkills.length === 0 ||
    vacancy.requiredSkills.some(
      (skill) => typeof skill !== "string" || skill.trim().length === 0,
    )
  ) {
    errors.push("La vacante debe tener al menos una habilidad requerida no vacía.");
  }
  if (
    !Array.isArray(vacancy.preferredSkills) ||
    vacancy.preferredSkills.some(
      (skill) => typeof skill !== "string" || skill.trim().length === 0,
    )
  ) {
    errors.push("Las habilidades preferidas deben ser textos no vacíos.");
  }
  if (
    typeof vacancy.minYearsExperience !== "number" ||
    !Number.isFinite(vacancy.minYearsExperience) ||
    vacancy.minYearsExperience < 0
  ) {
    errors.push("La experiencia mínima debe ser un número finito igual o mayor que 0.");
  }
  if (
    typeof vacancy.maxYearsExperience !== "number" ||
    !Number.isFinite(vacancy.maxYearsExperience)
  ) {
    errors.push("La experiencia máxima debe ser un número finito.");
  } else if (
    typeof vacancy.minYearsExperience === "number" &&
    Number.isFinite(vacancy.minYearsExperience) &&
    vacancy.maxYearsExperience < vacancy.minYearsExperience
  ) {
    errors.push("La experiencia máxima no puede ser menor que la mínima.");
  }
  if (
    !["A1", "A2", "B1", "B2", "C1", "C2", "Native"].includes(
      vacancy.requiredEnglishLevel,
    )
  ) {
    errors.push("El nivel de inglés requerido no es válido.");
  }
  if (
    !["Junior", "Semi-Senior", "Senior", "Lead", "Executive"].includes(
      vacancy.requiredSeniority,
    )
  ) {
    errors.push("El seniority requerido no es válido.");
  }
  if (
    typeof vacancy.salaryRangeMin !== "number" ||
    !Number.isFinite(vacancy.salaryRangeMin) ||
    vacancy.salaryRangeMin <= 0
  ) {
    errors.push("El salario mínimo debe ser un número finito mayor que 0.");
  }
  if (
    typeof vacancy.salaryRangeMax !== "number" ||
    !Number.isFinite(vacancy.salaryRangeMax) ||
    vacancy.salaryRangeMax <= 0
  ) {
    errors.push("El salario máximo debe ser un número finito mayor que 0.");
  } else if (
    typeof vacancy.salaryRangeMin === "number" &&
    Number.isFinite(vacancy.salaryRangeMin) &&
    vacancy.salaryRangeMax < vacancy.salaryRangeMin
  ) {
    errors.push("El salario máximo no puede ser menor que el mínimo.");
  }
  if (typeof vacancy.isRemote !== "boolean") {
    errors.push("isRemote debe ser un valor booleano.");
  }
  if (
    typeof vacancy.location !== "string" ||
    vacancy.location.trim().length === 0
  ) {
    errors.push("La ubicación debe ser un texto no vacío.");
  }
  if (!["Open", "In progress", "Closed", "On hold"].includes(vacancy.status)) {
    errors.push("El estado de la vacante no es válido.");
  }

  return { valid: errors.length === 0, errors };
}

export function isValidEmail(email: string): boolean {
  if (typeof email !== "string" || email.length === 0 || /\s/.test(email)) {
    return false;
  }

  const atIndex = email.indexOf("@");
  const dotIndex = email.indexOf(".", atIndex + 1);

  return (
    atIndex > 0 &&
    atIndex === email.lastIndexOf("@") &&
    dotIndex > atIndex + 1 &&
    dotIndex < email.length - 1
  );
}