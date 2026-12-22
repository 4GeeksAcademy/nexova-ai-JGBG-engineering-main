// hooks/useCandidates.ts
"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import type { Candidate } from "@/types/candidate";
import { getCandidates } from "@/services/api";
import { DEFAULT_PAGE_SIZE, DEFAULT_PAGE } from "@/lib/constants";

interface UseCandidatesOptions {
  initialPage?: number;
  initialLimit?: number;
  initialSearch?: string;
  initialSearchByEmail?: string;
  initialStatus?: string;
  initialStage?: string;
}

interface UseCandidatesReturn {
  candidates: Candidate[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  isLoading: boolean;
  error: string | null;
  search: string;
  searchByEmail: string;
  status: string;
  stage: string;
  setSearch: (value: string) => void;
  setSearchByEmail: (value: string) => void;
  setStatus: (value: string) => void;
  setStage: (value: string) => void;
  setPage: (page: number) => void;
  clearFilters: () => void;
  retry: () => void;
}

export function useCandidates(
  options: UseCandidatesOptions = {}
): UseCandidatesReturn {
  const {
    initialPage = DEFAULT_PAGE,
    initialLimit = DEFAULT_PAGE_SIZE,
    initialSearch = "",
    initialSearchByEmail = "",
    initialStatus = "",
    initialStage = "",
  } = options;

  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(initialPage);
  const [limit] = useState(initialLimit);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState(initialSearch);
  const [searchByEmail, setSearchByEmail] = useState(initialSearchByEmail);
  const [status, setStatus] = useState(initialStatus);
  const [stage, setStage] = useState(initialStage);
  const [, setRefreshKey] = useState(0);

  // Control de condiciones de carrera
  const fetchIdRef = useRef(0);

  const fetchData = useCallback(async () => {
    const fetchId = ++fetchIdRef.current;
    setIsLoading(true);
    setError(null);

    try {
      const result = await getCandidates(
        page,
        limit,
        search || undefined,
        searchByEmail || undefined,
        status || undefined,
        stage || undefined
      );

      // Solo actualizar si esta es la petición más reciente
      if (fetchId === fetchIdRef.current) {
        setCandidates(result.data);
        setTotal(result.total);
        setIsLoading(false);
      }
    } catch (err) {
      if (fetchId === fetchIdRef.current) {
        setError(
          err instanceof Error ? err.message : "Error al cargar candidatos"
        );
        setCandidates([]);
        setTotal(0);
        setIsLoading(false);
      }
    }
  }, [page, limit, search, searchByEmail, status, stage]);

  // Cargar datos cuando cambian los parámetros
  useEffect(() => {
    const timer = window.setTimeout(() => { void fetchData(); }, 0);
    return () => window.clearTimeout(timer);
  }, [fetchData]);

  const clearFilters = useCallback(() => {
    setSearch("");
    setSearchByEmail("");
    setStatus("");
    setStage("");
    setPage(DEFAULT_PAGE);
  }, []);

  const retry = useCallback(() => setRefreshKey((key) => key + 1), []);

  const totalPages = Math.max(1, Math.ceil(total / limit));

  return {
    candidates,
    total,
    page,
    limit,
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
  };
}
