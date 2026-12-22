// components/CandidateForm.tsx
"use client";

import { useState } from "react";
import type { Candidate, CandidateStage, CandidateStatus } from "@/types/candidate";
import { STATUS_OPTIONS, STAGE_OPTIONS } from "@/lib/constants";
import { createCandidate, updateCandidate } from "@/services/api";

interface CandidateFormProps {
  initialData?: Candidate;
  isEditing?: boolean;
  onSuccess: (candidate: Candidate) => void;
  onCancel: () => void;
}

interface FormErrors {
  [key: string]: string;
}

function validateForm(data: Record<string, string | number>): FormErrors {
  const errors: FormErrors = {};

  if (!data.full_name || (data.full_name as string).trim().length < 2) {
    errors.full_name = "El nombre debe contener al menos 2 caracteres";
  }

  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email as string)) {
    errors.email = "Ingresa un email válido (ejemplo: nombre@empresa.com)";
  }

  if (!data.phone || !/^\+\d{1,3}\s?\d{6,}$/.test(data.phone as string)) {
    errors.phone = "El teléfono debe incluir código de país (ejemplo: +34 612 345 678)";
  }

  if (!data.position || (data.position as string).trim().length < 2) {
    errors.position = "El puesto es obligatorio";
  }

  const expYears = Number(data.experience_years);
  if (isNaN(expYears) || expYears < 0 || expYears > 50) {
    errors.experience_years = "Los años de experiencia deben estar entre 0 y 50";
  }

  return errors;
}

export default function CandidateForm({
  initialData,
  isEditing = false,
  onSuccess,
  onCancel,
}: CandidateFormProps) {
  const [formData, setFormData] = useState({
    full_name: initialData?.full_name || "",
    email: initialData?.email || "",
    phone: initialData?.phone || "",
    position: initialData?.position || "",
    experience_years: initialData?.experience_years ?? 0,
    linkedin_url: initialData?.linkedin_url || "",
    cv_url: initialData?.cv_url || "",
    status: (initialData?.status ?? "received") as CandidateStatus,
    stage: (initialData?.stage ?? "pending") as CandidateStage,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" ? Number(value) : value,
    }));
    // Limpiar error del campo al escribir
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitSuccess(false);

    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Prevenir envíos duplicados
    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      const payload = {
        full_name: formData.full_name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        position: formData.position.trim(),
        experience_years: formData.experience_years,
        linkedin_url: formData.linkedin_url.trim() || undefined,
        cv_url: formData.cv_url.trim() || undefined,
        status: formData.status || undefined,
        stage: formData.stage || undefined,
      };

      let result: Candidate;
      if (isEditing && initialData) {
        result = await updateCandidate(initialData.id, payload);
      } else {
        result = await createCandidate(payload);
      }

      setSubmitSuccess(true);
      setTimeout(() => onSuccess(result), 800);
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Error al guardar candidato"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = (fieldName: string) =>
    `w-full rounded-lg border px-3 py-2 text-sm text-gray-700 placeholder-gray-400 transition-colors focus:outline-none focus:ring-2 ${
      errors[fieldName]
        ? "border-red-300 focus:border-red-400 focus:ring-red-100"
        : "border-gray-200 focus:border-blue-400 focus:ring-blue-100"
    }`;

  const labelClass = "mb-1 block text-sm font-medium text-gray-700";

  if (submitSuccess) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-green-100 bg-green-50 px-6 py-16">
        <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
          <svg className="h-7 w-7 text-green-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className="mb-1 text-lg font-semibold text-green-800">
          {isEditing ? "Candidatura actualizada" : "Candidatura creada"}
        </h3>
        <p className="text-sm text-green-700">
          {isEditing
            ? "Los cambios se han guardado correctamente."
            : "La candidatura se ha registrado correctamente."}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      {submitError && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
          {submitError}
        </div>
      )}

      {/* Información personal */}
      <fieldset>
        <legend className="mb-3 text-base font-semibold text-gray-900">
          Información personal
        </legend>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="full_name" className={labelClass}>
              Nombre completo <span className="text-red-500">*</span>
            </label>
            <input
              id="full_name"
              name="full_name"
              type="text"
              value={formData.full_name}
              onChange={handleChange}
              className={inputClass("full_name")}
              placeholder="Ej: Juan Pérez López"
              aria-required="true"
              aria-invalid={!!errors.full_name}
              aria-describedby={errors.full_name ? "error-full_name" : undefined}
            />
            {errors.full_name && (
              <p id="error-full_name" className="mt-1 text-xs text-red-500">
                {errors.full_name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="email" className={labelClass}>
              Email <span className="text-red-500">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              className={inputClass("email")}
              placeholder="Ej: juan@empresa.com"
              aria-required="true"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "error-email" : undefined}
            />
            {errors.email && (
              <p id="error-email" className="mt-1 text-xs text-red-500">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="phone" className={labelClass}>
              Teléfono <span className="text-red-500">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="text"
              value={formData.phone}
              onChange={handleChange}
              className={inputClass("phone")}
              placeholder="Ej: +34 612 345 678"
              aria-required="true"
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "error-phone" : undefined}
            />
            {errors.phone && (
              <p id="error-phone" className="mt-1 text-xs text-red-500">
                {errors.phone}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="position" className={labelClass}>
              Puesto solicitado <span className="text-red-500">*</span>
            </label>
            <input
              id="position"
              name="position"
              type="text"
              value={formData.position}
              onChange={handleChange}
              className={inputClass("position")}
              placeholder="Ej: Desarrollador Full Stack"
              aria-required="true"
              aria-invalid={!!errors.position}
              aria-describedby={errors.position ? "error-position" : undefined}
            />
            {errors.position && (
              <p id="error-position" className="mt-1 text-xs text-red-500">
                {errors.position}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="experience_years" className={labelClass}>
              Años de experiencia <span className="text-red-500">*</span>
            </label>
            <input
              id="experience_years"
              name="experience_years"
              type="number"
              min={0}
              max={50}
              value={formData.experience_years}
              onChange={handleChange}
              className={inputClass("experience_years")}
              aria-required="true"
              aria-invalid={!!errors.experience_years}
              aria-describedby={errors.experience_years ? "error-experience_years" : undefined}
            />
            {errors.experience_years && (
              <p id="error-experience_years" className="mt-1 text-xs text-red-500">
                {errors.experience_years}
              </p>
            )}
          </div>
        </div>
      </fieldset>

      {/* Enlaces */}
      <fieldset>
        <legend className="mb-3 text-base font-semibold text-gray-900">
          Enlaces
        </legend>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="linkedin_url" className={labelClass}>
              LinkedIn (URL)
            </label>
            <input
              id="linkedin_url"
              name="linkedin_url"
              type="url"
              value={formData.linkedin_url}
              onChange={handleChange}
              className={inputClass("linkedin_url")}
              placeholder="https://linkedin.com/in/usuario"
            />
          </div>

          <div>
            <label htmlFor="cv_url" className={labelClass}>
              CV (URL)
            </label>
            <input
              id="cv_url"
              name="cv_url"
              type="url"
              value={formData.cv_url}
              onChange={handleChange}
              className={inputClass("cv_url")}
              placeholder="https://.../cv.pdf"
            />
          </div>
        </div>
      </fieldset>

      {/* Estado y etapa (solo visible en edición) */}
      {isEditing && (
        <fieldset>
          <legend className="mb-3 text-base font-semibold text-gray-900">
            Estado y etapa
          </legend>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="status" className={labelClass}>
                Estado
              </label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                className={inputClass("status")}
              >
                {STATUS_OPTIONS.filter((opt) => opt.value !== "").map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="stage" className={labelClass}>
                Etapa
              </label>
              <select
                id="stage"
                name="stage"
                value={formData.stage}
                onChange={handleChange}
                className={inputClass("stage")}
              >
                {STAGE_OPTIONS.filter((opt) => opt.value !== "").map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </fieldset>
      )}

      {/* Botones */}
      <div className="flex items-center justify-end gap-3 border-t border-gray-100 pt-6">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting
            ? "Guardando..."
            : isEditing
            ? "Guardar cambios"
            : "Crear candidatura"}
        </button>
      </div>
    </form>
  );
}
