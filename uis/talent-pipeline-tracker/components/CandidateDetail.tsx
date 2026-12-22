// components/CandidateDetail.tsx
"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import type { Candidate, CandidateStatus, CandidateStage } from "@/types/candidate";
import { getCandidateById } from "@/services/api";
import { STATUS_LABELS, STAGE_LABELS, STATUS_COLORS, STAGE_COLORS } from "@/lib/constants";
import StatusStageEditor from "@/components/StatusStageEditor";
import CandidateNotes from "@/components/CandidateNotes";
import LoadingState from "@/components/LoadingState";
import ErrorState from "@/components/ErrorState";

export default function CandidateDetail({ id, returnQuery = "" }: { id: string; returnQuery?: string }) {
  const backQuery = returnQuery;
  const dashboardHref = backQuery ? `/?${backQuery}` : "/";
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCandidate = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getCandidateById(id);
      setCandidate(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al cargar candidato");
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    const timer = window.setTimeout(() => { void fetchCandidate(); }, 0);
    return () => window.clearTimeout(timer);
  }, [fetchCandidate]);

  const handleStatusStageUpdate = (newStatus: CandidateStatus, newStage: CandidateStage) => {
    if (!candidate) return;
    setCandidate({ ...candidate, status: newStatus, stage: newStage });
  };

  if (isLoading) {
    return <LoadingState message="Cargando candidato..." />;
  }

  if (error) {
    return (
      <ErrorState
        message={error}
        onRetry={fetchCandidate}
      />
    );
  }

  if (!candidate) {
    return <ErrorState message="Candidato no encontrado" />;
  }

  return (
    <div className="space-y-6">
      {/* Navegación superior */}
      <div className="flex items-center justify-between">
        <Link
          href={dashboardHref}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 transition-colors hover:text-blue-800"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          Volver al dashboard
        </Link>

        <Link
          href={`/candidates/${id}/edit`}
          className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
          </svg>
          Editar
        </Link>
      </div>

      {/* Cabecera del candidato */}
      <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              {candidate.full_name}
            </h1>
            <p className="mt-1 text-base text-gray-500">{candidate.position}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${STATUS_COLORS[candidate.status] || "bg-gray-100 text-gray-800 border-gray-200"}`}>
              {STATUS_LABELS[candidate.status] || "Estado no disponible"}
            </span>
            <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${STAGE_COLORS[candidate.stage] || "bg-gray-100 text-gray-800 border-gray-200"}`}>
              {STAGE_LABELS[candidate.stage] || "Etapa no disponible"}
            </span>
          </div>
        </div>
      </div>

      {/* Editor rápido de estado y etapa */}
      <StatusStageEditor
        recordId={id}
        currentStatus={candidate.status}
        currentStage={candidate.stage}
        onUpdate={handleStatusStageUpdate}
      />

      {/* Información detallada */}
      <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">
          Información del candidato
        </h2>
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <dt className="text-xs font-medium text-gray-500">Nombre completo</dt>
            <dd className="mt-0.5 text-sm text-gray-900">{candidate.full_name}</dd>
          </div>

          <div>
            <dt className="text-xs font-medium text-gray-500">Email</dt>
            <dd className="mt-0.5">
              <a
                href={`mailto:${candidate.email}`}
                className="text-sm text-blue-600 hover:text-blue-800 hover:underline"
              >
                {candidate.email}
              </a>
            </dd>
          </div>

          <div>
            <dt className="text-xs font-medium text-gray-500">Teléfono</dt>
            <dd className="mt-0.5">
              <a
                href={`tel:${candidate.phone}`}
                className="text-sm text-blue-600 hover:text-blue-800 hover:underline"
              >
                {candidate.phone}
              </a>
            </dd>
          </div>

          <div>
            <dt className="text-xs font-medium text-gray-500">Puesto solicitado</dt>
            <dd className="mt-0.5 text-sm text-gray-900">{candidate.position}</dd>
          </div>

          <div>
            <dt className="text-xs font-medium text-gray-500">Años de experiencia</dt>
            <dd className="mt-0.5 text-sm text-gray-900">
              {candidate.experience_years} años
            </dd>
          </div>

          <div>
            <dt className="text-xs font-medium text-gray-500">Estado</dt>
            <dd className="mt-0.5">
              <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${STATUS_COLORS[candidate.status] || "bg-gray-100 text-gray-800 border-gray-200"}`}>
                {STATUS_LABELS[candidate.status] || "Estado no disponible"}
              </span>
            </dd>
          </div>

          <div>
            <dt className="text-xs font-medium text-gray-500">Etapa</dt>
            <dd className="mt-0.5">
              <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${STAGE_COLORS[candidate.stage] || "bg-gray-100 text-gray-800 border-gray-200"}`}>
                {STAGE_LABELS[candidate.stage] || "Etapa no disponible"}
              </span>
            </dd>
          </div>

          {candidate.linkedin_url && (
            <div>
              <dt className="text-xs font-medium text-gray-500">LinkedIn</dt>
              <dd className="mt-0.5">
                <a
                  href={candidate.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 hover:underline"
                >
                  Ver perfil
                  <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                  </svg>
                </a>
              </dd>
            </div>
          )}

          {candidate.cv_url && (
            <div>
              <dt className="text-xs font-medium text-gray-500">CV</dt>
              <dd className="mt-0.5">
                <a
                  href={candidate.cv_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 hover:underline"
                >
                  Ver CV
                  <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                  </svg>
                </a>
              </dd>
            </div>
          )}

          <div>
            <dt className="text-xs font-medium text-gray-500">Fecha de registro</dt>
            <dd className="mt-0.5 text-sm text-gray-900">
              {new Date(candidate.applied_at || candidate.updated_at).toLocaleDateString("es-ES", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </dd>
          </div>
        </dl>
      </div>

      {/* Notas */}
      <CandidateNotes recordId={id} />
    </div>
  );
}
