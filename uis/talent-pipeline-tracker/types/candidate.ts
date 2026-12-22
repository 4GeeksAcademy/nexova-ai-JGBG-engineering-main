export interface Note {
  id: string;
  record_id: string;
  content: string;
  created_at: string;
}

export interface NotesResponse {
  data: Note[];
  meta: {
    total: number;
  };
}

export interface Candidate {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  position: string;
  linkedin_url: string | null;
  cv_url: string | null;
  status: CandidateStatus;
  stage: CandidateStage;
  experience_years: number;
  applied_at: string;
  updated_at: string;
  notes: Note[];
  notes_count: number;
}

export type CandidateStatus = "received" | "in_progress" | "selected" | "discarded";
export type CandidateStage = "pending" | "review" | "personal_interview" | "technical_interview" | "offer_presented";

export interface CandidatesResponse {
  total: number;
  page: number;
  limit: number;
  data: Candidate[];
}

// Payloads para operaciones de escritura
export interface CreateCandidatePayload {
  full_name: string;
  email: string;
  phone: string;
  position: string;
  experience_years: number;
  linkedin_url?: string;
  cv_url?: string;
  status?: CandidateStatus;
  stage?: CandidateStage;
}

export interface UpdateCandidatePayload {
  full_name: string;
  email: string;
  phone: string;
  position: string;
  experience_years: number;
  linkedin_url?: string;
  cv_url?: string;
  status?: CandidateStatus;
  stage?: CandidateStage;
}

export interface UpdateStatusStagePayload {
  status?: CandidateStatus;
  stage?: CandidateStage;
}

export interface CreateNotePayload {
  content: string;
}
