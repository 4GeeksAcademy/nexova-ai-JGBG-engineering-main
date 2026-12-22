// app/candidates/new/page.tsx
"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import type { Candidate } from "@/types/candidate";
import CandidateForm from "@/components/CandidateForm";

export default function NewCandidatePage() {
  const router = useRouter();

  const handleSuccess = (candidate: Candidate) => {
    router.push(`/candidates/${candidate.id}`);
  };

  const handleCancel = () => {
    router.back();
  };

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
          Volver al dashboard
        </Link>
        <span className="text-gray-300">/</span>
        <span className="text-sm text-gray-500">Nueva candidatura</span>
      </div>

      {/* Formulario */}
      <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="mb-6 text-2xl font-bold text-gray-900 sm:text-3xl">
          Nueva candidatura
        </h1>
        <p className="mb-8 text-sm text-gray-500">
          Completa los campos para registrar un nuevo candidato en el pipeline de selección.
        </p>

        <CandidateForm
          onSuccess={handleSuccess}
          onCancel={handleCancel}
        />
      </div>
    </div>
  );
}
