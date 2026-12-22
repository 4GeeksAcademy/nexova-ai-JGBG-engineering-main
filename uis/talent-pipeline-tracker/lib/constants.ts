// lib/constants.ts
// Constantes de configuración para el Talent Pipeline Tracker

export const API_ENDPOINTS = {
  RECORDS: "/records",
} as const;

export const DEFAULT_PAGE_SIZE = 20;
export const DEFAULT_PAGE = 1;

export const STATUS_OPTIONS = [
  { value: "", label: "Todos los estados" },
  { value: "received", label: "Recibida" },
  { value: "in_progress", label: "En proceso" },
  { value: "selected", label: "Seleccionada" },
  { value: "discarded", label: "Descartada" },
] as const;

export const STAGE_OPTIONS = [
  { value: "", label: "Todas las etapas" },
  { value: "pending", label: "Pendiente de revisión" },
  { value: "review", label: "En revisión" },
  { value: "personal_interview", label: "Entrevista personal" },
  { value: "technical_interview", label: "Entrevista técnica" },
  { value: "offer_presented", label: "Oferta presentada" },
] as const;

export const STATUS_LABELS: Record<string, string> = {
  received: "Recibida",
  in_progress: "En proceso",
  selected: "Seleccionada",
  discarded: "Descartada",
};

export const STAGE_LABELS: Record<string, string> = {
  pending: "Pendiente de revisión",
  review: "En revisión",
  personal_interview: "Entrevista personal",
  technical_interview: "Entrevista técnica",
  offer_presented: "Oferta presentada",
};

export const STATUS_COLORS: Record<string, string> = {
  received: "bg-blue-100 text-blue-800 border-blue-200",
  in_progress: "bg-yellow-100 text-yellow-800 border-yellow-200",
  selected: "bg-green-100 text-green-800 border-green-200",
  discarded: "bg-red-100 text-red-800 border-red-200",
};

export const STAGE_COLORS: Record<string, string> = {
  pending: "bg-gray-100 text-gray-800 border-gray-200",
  review: "bg-indigo-100 text-indigo-800 border-indigo-200",
  personal_interview: "bg-purple-100 text-purple-800 border-purple-200",
  technical_interview: "bg-orange-100 text-orange-800 border-orange-200",
  offer_presented: "bg-teal-100 text-teal-800 border-teal-200",
};
