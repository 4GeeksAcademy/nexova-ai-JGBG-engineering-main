// components/CandidateNotes.tsx
"use client";

import { useState, useEffect, useCallback } from "react";
import type { Note } from "@/types/candidate";
import { getNotes, createNote, deleteNote } from "@/services/api";
import LoadingState from "@/components/LoadingState";
import ErrorState from "@/components/ErrorState";

interface CandidateNotesProps {
  recordId: string;
  onNotesChange?: (newCount: number) => void;
}

function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  try {
    const date = new Date(dateStr);
    return date.toLocaleDateString("es-ES", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return dateStr;
  }
}

export default function CandidateNotes({ recordId, onNotesChange }: CandidateNotesProps) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [newNoteContent, setNewNoteContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const loadNotes = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await getNotes(recordId);
      setNotes(data);
      setIsLoading(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al cargar notas");
      setIsLoading(false);
    }
  }, [recordId]);

  useEffect(() => {
    const timer = window.setTimeout(() => { void loadNotes(); }, 0);
    return () => window.clearTimeout(timer);
  }, [loadNotes]);

  const handleAddNote = async () => {
    const trimmed = newNoteContent.trim();
    if (!trimmed) return;

    setIsSubmitting(true);
    try {
      const newNote = await createNote(recordId, { content: trimmed });
      const updatedNotes = [newNote, ...notes];
      setNotes(updatedNotes);
      onNotesChange?.(updatedNotes.length);
      setNewNoteContent("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al crear nota");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteNote = async (noteId: string) => {
    setIsDeleting(true);
    try {
      await deleteNote(recordId, noteId);
      const updatedNotes = notes.filter((note) => note.id !== noteId);
      setNotes(updatedNotes);
      onNotesChange?.(updatedNotes.length);
      setDeleteConfirmId(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al eliminar nota");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleAddNote();
    }
  };

  if (isLoading) return <LoadingState message="Cargando notas..." />;
  if (error) return <ErrorState message={error} onRetry={loadNotes} />;

  return (
    <div className="rounded-xl border border-gray-100 bg-white shadow-sm">
      <div className="border-b border-gray-100 px-5 py-4">
        <h3 className="text-base font-semibold text-gray-900">
          Notas ({notes.length})
        </h3>
      </div>

      {/* Formulario de nueva nota */}
      <div className="border-b border-gray-50 px-5 py-4">
        <label htmlFor="new-note" className="sr-only">
          Escribir una nota
        </label>
        <textarea
          id="new-note"
          rows={3}
          placeholder="Escribe una nota..."
          value={newNoteContent}
          onChange={(e) => setNewNoteContent(e.target.value)}
          onKeyDown={handleKeyDown}
          className="w-full resize-none rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 placeholder-gray-400 transition-colors focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
          disabled={isSubmitting}
          aria-label="Nueva nota"
        />
        <div className="mt-2 flex items-center justify-between">
          <span className="text-xs text-gray-400">
            Enter para enviar · Shift+Enter para salto de línea
          </span>
          <button
            type="button"
            onClick={handleAddNote}
            disabled={!newNoteContent.trim() || isSubmitting}
            className="rounded-lg bg-blue-600 px-3.5 py-1.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? "Guardando..." : "Añadir nota"}
          </button>
        </div>
      </div>

      {/* Lista de notas */}
      <div className="px-5 py-4">
        {notes.length === 0 ? (
          <p className="py-4 text-center text-sm text-gray-400">
            No hay notas para este candidato.
          </p>
        ) : (
          <div className="space-y-3">
            {notes.map((note) => (
              <div
                key={note.id}
                className="rounded-lg border border-gray-100 bg-gray-50/50 p-3 transition-colors hover:bg-gray-50"
              >
                <div className="mb-1 flex items-start justify-between gap-2">
                  <p className="whitespace-pre-wrap text-sm text-gray-700">
                    {note.content}
                  </p>
                  {deleteConfirmId === note.id ? (
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleDeleteNote(note.id)}
                        disabled={isDeleting}
                        className="rounded px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-500"
                        aria-label="Confirmar eliminación"
                      >
                        {isDeleting ? "..." : "Sí"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteConfirmId(null)}
                        className="rounded px-2 py-1 text-xs font-medium text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-400"
                        aria-label="Cancelar eliminación"
                      >
                        No
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setDeleteConfirmId(note.id)}
                      className="shrink-0 rounded p-1 text-gray-400 transition-colors hover:bg-red-50 hover:text-red-500 focus:outline-none focus:ring-2 focus:ring-red-500"
                      aria-label="Eliminar nota"
                    >
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                      </svg>
                    </button>
                  )}
                </div>
                <p className="text-xs text-gray-400">
                  {formatDate(note.created_at)}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
