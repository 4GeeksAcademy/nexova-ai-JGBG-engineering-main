"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCandidates } from "@/hooks/useCandidates";
import { getCandidates } from "@/services/api";
import type { Candidate } from "@/types/candidate";
import DashboardStats from "@/components/DashboardStats";
import CandidateFilters from "@/components/CandidateFilters";
import CandidateList from "@/components/CandidateList";
import Pagination from "@/components/Pagination";
import LoadingState from "@/components/LoadingState";
import ErrorState from "@/components/ErrorState";
import EmptyState from "@/components/EmptyState";

function DashboardContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const queryKey = searchParams.toString();
  const params = new URLSearchParams(queryKey);
  const parsedPage = Number(params.get("page"));
  const [allCandidates, setAllCandidates] = useState<Candidate[]>([]);
  const {
    candidates,
    total,
    page,
    totalPages,
    isLoading,
    error,
    search,
    searchByEmail,
    status,
    stage,
    setSearch,
    setSearchByEmail,
    setStatus,
    setStage,
    setPage,
    clearFilters,
    retry,
  } = useCandidates({
    initialPage: Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1,
    initialSearch: params.get("search") ?? "",
    initialSearchByEmail: params.get("email") ?? "",
    initialStatus: params.get("status") ?? "",
    initialStage: params.get("stage") ?? "",
  });

  useEffect(() => {
    const next = new URLSearchParams();
    if (search) next.set("search", search);
    if (searchByEmail) next.set("email", searchByEmail);
    if (status) next.set("status", status);
    if (stage) next.set("stage", stage);
    if (page > 1) next.set("page", String(page));
    const query = next.toString();
    if (query !== queryKey) router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }, [search, searchByEmail, status, stage, page, pathname, queryKey, router]);

  const refreshStats = async () => {
    try {
      const firstPage = await getCandidates(1, 100);
      const pages = Math.ceil(firstPage.total / firstPage.limit);
      const remainingPages = await Promise.all(
        Array.from({ length: Math.max(0, pages - 1) }, (_, index) =>
          getCandidates(index + 2, firstPage.limit)
        )
      );
      setAllCandidates([...firstPage.data, ...remainingPages.flatMap((result) => result.data)]);
    } catch {
      setAllCandidates([]);
    }
  };

  useEffect(() => {
    const timer = window.setTimeout(() => { void refreshStats(); }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const stats = {
    received: allCandidates.filter((candidate) => candidate.status === "received").length,
    inProgress: allCandidates.filter((candidate) => candidate.status === "in_progress").length,
    discarded: allCandidates.filter((candidate) => candidate.status === "discarded").length,
    selected: allCandidates.filter((candidate) => candidate.status === "selected").length,
  };

  const hasActiveFilters = !!(search || searchByEmail || status || stage);
  const handleSearchChange = useCallback((value: string) => { setSearch(value); setPage(1); }, [setSearch, setPage]);
  const handleEmailSearchChange = useCallback((value: string) => { setSearchByEmail(value); setPage(1); }, [setSearchByEmail, setPage]);

  return (
    <div className="space-y-6">
      {/* Encabezado */}
      <div>
        <h1 className="text-2xl font-bold text-blue-900 sm:text-3xl">
          Dashboard de candidatos
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Panel de seguimiento del pipeline de selección de Nexova
        </p>
      </div>

      {/* Estadísticas */}
      <DashboardStats
        total={allCandidates.length}
        received={stats.received}
        inProcess={stats.inProgress}
        discarded={stats.discarded}
        selected={stats.selected}
      />

      {/* Filtros */}
      <CandidateFilters
        search={search}
        searchByEmail={searchByEmail}
        status={status}
        stage={stage}
        onSearchChange={handleSearchChange}
        onSearchByEmailChange={handleEmailSearchChange}
        onStatusChange={(v) => { setStatus(v); setPage(1); }}
        onStageChange={(v) => { setStage(v); setPage(1); }}
        onClearFilters={clearFilters}
        hasActiveFilters={hasActiveFilters}
      />

      {/* Contenido principal */}
      {isLoading ? (
        <LoadingState message="Cargando candidatos..." />
      ) : error ? (
        <ErrorState message={error} onRetry={() => { retry(); void refreshStats(); }} />
      ) : candidates.length === 0 ? (
        <EmptyState
          title={hasActiveFilters ? "Sin resultados" : "No hay candidatos"}
          message={
            hasActiveFilters
              ? "No se encontraron candidatos con los filtros seleccionados. Prueba con otros criterios."
              : "Aún no hay candidatos registrados. Crea la primera candidatura."
          }
          actionLabel={hasActiveFilters ? "Limpiar filtros" : undefined}
          onAction={hasActiveFilters ? clearFilters : undefined}
        />
      ) : (
        <>
          <CandidateList candidates={candidates} />
          <Pagination
            page={page}
            totalPages={totalPages}
            total={total}
            onPageChange={setPage}
          />
        </>
      )}
    </div>
  );
}

export default function DashboardPage() {
  return <Suspense fallback={<LoadingState message="Cargando candidatos..." />}><DashboardContent /></Suspense>;
}
