// components/EditCandidate.tsx
"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { Candidate } from "@/types/candidate";
import { getCandidateById } from "@/services/api";
import CandidateForm from "@/components/CandidateForm";
import LoadingState from "@/components/LoadingState";
import ErrorState from "@/components/ErrorState";

export default function EditCandidate({ id }: { id: string }) {
  const router = useRouter();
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

  const handleSuccess = () => {
    router.push(`/candidates/${id}`);
  };

  const handleCancel = () => {
    router.back();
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
      <div className="flex items-center gap-2">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 transition-colors hover:text-blue-800"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          Dashboard
        </Link>
        <span className="text-gray-300">/</span>
        <Link
          href={`/candidates/${id}`}
          className="text-sm font-medium text-blue-600 transition-colors hover:text-blue-800"
        >
          {candidate.full_name}
        </Link>
        <span className="text-gray-300">/</span>
        <span className="text-sm text-gray-500">Editar</span>
      </div>

      {/* Formulario de edición */}
      <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="mb-6 text-2xl font-bold text-gray-900 sm:text-3xl">
          Editar candidatura
        </h1>
        <p className="mb-8 text-sm text-gray-500">
          Modifica los datos del candidato. Los cambios se guardarán al enviar el formulario.
        </p>

        <CandidateForm
          initialData={candidate}
          isEditing
          onSuccess={handleSuccess}
          onCancel={handleCancel}
        />
      </div>
    </div>
  );
}
