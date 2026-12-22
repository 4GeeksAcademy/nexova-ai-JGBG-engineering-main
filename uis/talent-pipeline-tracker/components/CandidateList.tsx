// components/CandidateList.tsx
"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { Candidate } from "@/types/candidate";
import { STATUS_LABELS, STAGE_LABELS, STATUS_COLORS, STAGE_COLORS } from "@/lib/constants";

interface CandidateListProps {
  candidates: Candidate[];
}

function formatDate(dateStr: string): string {
  if (!dateStr) return "—";
  try {
    const date = new Date(dateStr);
    return date.toLocaleDateString("es-ES", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return dateStr;
  }
}

function MobileCandidateCard({ candidate, returnQuery }: { candidate: Candidate; returnQuery: string }) {
  return (
    <Link
      href={`/candidates/${candidate.id}${returnQuery ? `?${returnQuery}` : ""}`}
      className="block rounded-xl border border-gray-100 bg-white p-4 shadow-sm transition-all hover:shadow-md hover:border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      <div className="mb-3 flex items-start justify-between">
        <div>
          <h3 className="font-semibold text-gray-900">{candidate.full_name}</h3>
          <p className="mt-0.5 text-sm text-gray-500">{candidate.position}</p>
        </div>
        <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${STATUS_COLORS[candidate.status] || "bg-gray-100 text-gray-800 border-gray-200"}`}>
          {STATUS_LABELS[candidate.status] || "Estado no disponible"}
        </span>
      </div>

      <div className="mb-3 flex flex-wrap gap-2">
        <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${STAGE_COLORS[candidate.stage] || "bg-gray-100 text-gray-800 border-gray-200"}`}>
          {STAGE_LABELS[candidate.stage] || "Etapa no disponible"}
        </span>
        {candidate.experience_years != null && (
          <span className="inline-flex items-center rounded-full border border-gray-200 bg-gray-50 px-2 py-0.5 text-xs font-medium text-gray-600">
            {candidate.experience_years} {candidate.experience_years === 1 ? "año" : "años"}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between text-xs text-gray-400">
        <span>{candidate.email}</span>
        <span>{formatDate(candidate.applied_at)}</span>
      </div>

    </Link>
  );
}

export default function CandidateList({ candidates }: CandidateListProps) {
  const returnQuery = useSearchParams().toString();
  if (candidates.length === 0) return null;

  return (
    <>
      {/* Vista móvil: tarjetas */}
      <div className="space-y-3 sm:hidden">
        {candidates.map((candidate) => (
          <MobileCandidateCard key={candidate.id} candidate={candidate} returnQuery={returnQuery} />
        ))}
      </div>

      {/* Vista escritorio: tabla */}
      <div className="hidden sm:block overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-100">
            <thead>
              <tr className="bg-gray-50">
                <th scope="col" className="px-4 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Nombre
                </th>
                <th scope="col" className="px-4 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Email
                </th>
                <th scope="col" className="px-4 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Puesto
                </th>
                <th scope="col" className="px-4 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Experiencia
                </th>
                <th scope="col" className="px-4 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Estado
                </th>
                <th scope="col" className="px-4 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Etapa
                </th>
                <th scope="col" className="px-4 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-gray-500">
                  Fecha
                </th>
                <th scope="col" className="relative px-4 py-3.5">
                  <span className="sr-only">Acciones</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {candidates.map((candidate) => (
                <tr
                  key={candidate.id}
                  className="transition-colors hover:bg-blue-50/30"
                >
                  <td className="whitespace-nowrap px-4 py-3.5">
                    <Link
                      href={`/candidates/${candidate.id}${returnQuery ? `?${returnQuery}` : ""}`}
                      className="text-sm font-medium text-blue-900 hover:text-blue-700 focus:outline-none focus:underline"
                    >
                      {candidate.full_name}
                    </Link>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-sm text-gray-600">
                    {candidate.email}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-sm text-gray-700">
                    {candidate.position}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-sm text-gray-600">
                    {candidate.experience_years != null
                      ? `${candidate.experience_years} ${candidate.experience_years === 1 ? "año" : "años"}`
                      : "—"}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${STATUS_COLORS[candidate.status] || "bg-gray-100 text-gray-800 border-gray-200"}`}>
                      {STATUS_LABELS[candidate.status] || "Estado no disponible"}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${STAGE_COLORS[candidate.stage] || "bg-gray-100 text-gray-800 border-gray-200"}`}>
                      {STAGE_LABELS[candidate.stage] || "Etapa no disponible"}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-sm text-gray-500">
                    {formatDate(candidate.applied_at)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-right">
                    <Link
                      href={`/candidates/${candidate.id}${returnQuery ? `?${returnQuery}` : ""}`}
                      className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-medium text-blue-600 transition-colors hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      aria-label={`Ver detalle de ${candidate.full_name}`}
                    >
                      Ver
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                      </svg>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
