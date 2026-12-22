// components/CandidateFilters.tsx
"use client";

import { useEffect, useState } from "react";
import { STATUS_OPTIONS, STAGE_OPTIONS } from "@/lib/constants";

interface CandidateFiltersProps {
  search: string;
  searchByEmail: string;
  status: string;
  stage: string;
  onSearchChange: (value: string) => void;
  onSearchByEmailChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onStageChange: (value: string) => void;
  onClearFilters: () => void;
  hasActiveFilters: boolean;
}

export default function CandidateFilters({
  search,
  searchByEmail,
  status,
  stage,
  onSearchChange,
  onSearchByEmailChange,
  onStatusChange,
  onStageChange,
  onClearFilters,
  hasActiveFilters,
}: CandidateFiltersProps) {
  const [searchInput, setSearchInput] = useState(search);
  const [emailInput, setEmailInput] = useState(searchByEmail);
  useEffect(() => {
    if (searchInput === search) return;
    const timer = window.setTimeout(() => onSearchChange(searchInput), 400);
    return () => window.clearTimeout(timer);
  }, [searchInput, search, onSearchChange]);

  useEffect(() => {
    if (emailInput === searchByEmail) return;
    const timer = window.setTimeout(() => onSearchByEmailChange(emailInput), 400);
    return () => window.clearTimeout(timer);
  }, [emailInput, searchByEmail, onSearchByEmailChange]);

  return (
    <div className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {/* Búsqueda por nombre */}
        <div>
          <label htmlFor="search-name" className="mb-1 block text-xs font-medium text-gray-500">
            Buscar por nombre
          </label>
          <input
            id="search-name"
            type="text"
            autoComplete="off"
            placeholder="Nombre del candidato..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 placeholder-gray-400 transition-colors focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {/* Búsqueda por email */}
        <div>
          <label htmlFor="search-email" className="mb-1 block text-xs font-medium text-gray-500">
            Buscar por email
          </label>
          <input
            id="search-email"
            type="text"
            inputMode="email"
            autoComplete="off"
            placeholder="Correo electrónico..."
            value={emailInput}
            onChange={(e) => setEmailInput(e.target.value)}
            className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 placeholder-gray-400 transition-colors focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {/* Filtro por estado */}
        <div>
          <label htmlFor="filter-status" className="mb-1 block text-xs font-medium text-gray-500">
            Estado
          </label>
          <select
            id="filter-status"
            value={status}
            onChange={(e) => onStatusChange(e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 transition-colors focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
            aria-label="Filtrar por estado"
          >
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Filtro por etapa */}
        <div>
          <label htmlFor="filter-stage" className="mb-1 block text-xs font-medium text-gray-500">
            Etapa
          </label>
          <select
            id="filter-stage"
            value={stage}
            onChange={(e) => onStageChange(e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 transition-colors focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
            aria-label="Filtrar por etapa"
          >
            {STAGE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Botón limpiar */}
        <div className="flex items-end">
          <button
            type="button"
            onClick={onClearFilters}
            disabled={!hasActiveFilters}
            className={`w-full rounded-lg px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 ${
              hasActiveFilters
                ? "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 focus:ring-gray-400"
                : "cursor-not-allowed border border-gray-100 bg-gray-50 text-gray-400"
            }`}
            aria-label="Limpiar filtros"
          >
            Limpiar filtros
          </button>
        </div>
      </div>
    </div>
  );
}
