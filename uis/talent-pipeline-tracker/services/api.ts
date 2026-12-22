import type {
  CandidatesResponse,
  Candidate,
  Note,
  NotesResponse,
  CreateCandidatePayload,
  UpdateCandidatePayload,
  UpdateStatusStagePayload,
  CreateNotePayload,
} from "@/types/candidate";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

if (!API_URL) {
  throw new Error("La URL de la API no está configurada");
}

// ─── Gestión de candidatos ────────────────────────────────────────

export async function getCandidates(
  page: number = 1,
  limit: number = 20,
  search?: string,
  searchByEmail?: string,
  status?: string,
  stage?: string
): Promise<CandidatesResponse> {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });

  if (search) params.append("search", search);
  if (searchByEmail) params.append("search_by_email", searchByEmail);
  if (status) params.append("status", status);
  if (stage) params.append("stage", stage);

  const response = await fetch(`${API_URL}/records?${params.toString()}`, {
    method: "GET",
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Error al cargar candidatos: ${response.status}`);
  }

  return response.json();
}

export async function getCandidateById(id: string): Promise<Candidate> {
  const response = await fetch(`${API_URL}/records/${id}`, {
    method: "GET",
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Error al cargar el candidato: ${response.status}`);
  }

  return response.json();
}

export async function createCandidate(
  payload: CreateCandidatePayload
): Promise<Candidate> {
  const response = await fetch(`${API_URL}/records`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(
      errorData?.message || `Error al crear candidato: ${response.status}`
    );
  }

  return response.json();
}

export async function updateCandidate(
  id: string,
  payload: UpdateCandidatePayload
): Promise<Candidate> {
  const response = await fetch(`${API_URL}/records/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(
      errorData?.message || `Error al actualizar candidato: ${response.status}`
    );
  }

  return response.json();
}

export async function updateCandidateStatusStage(
  id: string,
  payload: UpdateStatusStagePayload
): Promise<Candidate> {
  const response = await fetch(`${API_URL}/records/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(
      errorData?.message || `Error al actualizar estado: ${response.status}`
    );
  }

  return response.json();
}

// ─── Gestión de notas ─────────────────────────────────────────────

export async function getNotes(recordId: string): Promise<Note[]> {
  const response = await fetch(`${API_URL}/records/${recordId}/notes`, {
    method: "GET",
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Error al cargar notas: ${response.status}`);
  }

  const payload: unknown = await response.json();
  if (!isNotesResponse(payload)) {
    throw new Error("Respuesta inválida al cargar notas: se esperaba un array en data");
  }
  return payload.data;
}

function isNotesResponse(value: unknown): value is NotesResponse {
  if (typeof value !== "object" || value === null || !("data" in value) || !("meta" in value)) {
    return false;
  }
  if (!Array.isArray(value.data) || !value.data.every(isNote)) return false;
  return (
    typeof value.meta === "object" && value.meta !== null &&
    "total" in value.meta && typeof value.meta.total === "number"
  );
}

function isNote(value: unknown): value is Note {
  if (typeof value !== "object" || value === null) return false;
  return (
    "id" in value && typeof value.id === "string" &&
    "record_id" in value && typeof value.record_id === "string" &&
    "content" in value && typeof value.content === "string" &&
    "created_at" in value && typeof value.created_at === "string"
  );
}

export async function createNote(
  recordId: string,
  payload: CreateNotePayload
): Promise<Note> {
  const response = await fetch(`${API_URL}/records/${recordId}/notes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(
      errorData?.message || `Error al crear nota: ${response.status}`
    );
  }

  const result: unknown = await response.json();
  if (isNote(result)) {
    return result;
  }
  if (typeof result === "object" && result !== null && "data" in result && isNote(result.data)) {
    return result.data;
  }
  throw new Error("Respuesta inválida al crear nota");
}

export async function deleteNote(
  recordId: string,
  noteId: string
): Promise<void> {
  const response = await fetch(
    `${API_URL}/records/${recordId}/notes/${noteId}`,
    {
      method: "DELETE",
    }
  );

  if (!response.ok) {
    throw new Error(`Error al eliminar nota: ${response.status}`);
  }
}
