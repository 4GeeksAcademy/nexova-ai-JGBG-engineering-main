// components/StatusStageEditor.tsx
"use client";

import { useState } from "react";
import { STATUS_OPTIONS, STAGE_OPTIONS, STATUS_LABELS, STAGE_LABELS, STATUS_COLORS, STAGE_COLORS } from "@/lib/constants";
import { updateCandidateStatusStage } from "@/services/api";
import type { CandidateStatus, CandidateStage, UpdateStatusStagePayload } from "@/types/candidate";

interface StatusStageEditorProps {
  recordId: string;
  currentStatus: CandidateStatus;
  currentStage: CandidateStage;
  onUpdate: (status: CandidateStatus, stage: CandidateStage) => void;
}

export default function StatusStageEditor({
  recordId,
  currentStatus,
  currentStage,
  onUpdate,
}: StatusStageEditorProps) {
  const [status, setStatus] = useState(currentStatus);
  const [stage, setStage] = useState(currentStage);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSave = async () => {
    if (status === currentStatus && stage === currentStage) {
      setIsEditing(false);
      return;
    }

    setIsSaving(true);
    setError(null);
    setSuccess(false);

    try {
      const payload: UpdateStatusStagePayload = {};
      if (status !== currentStatus) payload.status = status;
      if (stage !== currentStage) payload.stage = stage;

      await updateCandidateStatusStage(recordId, payload);
      setSuccess(true);
      setIsEditing(false);
      onUpdate(status, stage);

      // Ocultar mensaje de éxito después de 3 segundos
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al actualizar");
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setStatus(currentStatus);
    setStage(currentStage);
    setIsEditing(false);
    setError(null);
  };

  if (!isEditing) {
    return (
      <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <div>
              <span className="text-xs font-medium text-gray-500">Estado</span>
              <p className={`mt-0.5 inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${STATUS_COLORS[currentStatus] || "bg-gray-100 text-gray-800 border-gray-200"}`}>
                {STATUS_LABELS[currentStatus] || "Estado no disponible"}
              </p>
            </div>
            <div className="hidden sm:block text-gray-300">|</div>
            <div>
              <span className="text-xs font-medium text-gray-500">Etapa</span>
              <p className={`mt-0.5 inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${STAGE_COLORS[currentStage] || "bg-gray-100 text-gray-800 border-gray-200"}`}>
                {STAGE_LABELS[currentStage] || "Etapa no disponible"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="rounded-lg px-3 py-1.5 text-sm font-medium text-blue-600 transition-colors hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Editar estado y etapa"
          >
            Editar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-blue-100 bg-blue-50 p-5 shadow-sm">
      <h4 className="mb-3 text-sm font-semibold text-gray-900">
        Actualizar estado y etapa
      </h4>

      {error && (
        <div className="mb-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700" role="alert">
          {error}
        </div>
      )}

      {success && (
        <div className="mb-3 rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-xs text-green-700" role="status">
          Actualizado correctamente
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="edit-status" className="mb-1 block text-xs font-medium text-gray-600">
            Estado
          </label>
          <select
            id="edit-status"
            value={status}
            onChange={(e) => setStatus(e.target.value as CandidateStatus)}
            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
            aria-label="Seleccionar estado"
          >
            {STATUS_OPTIONS.filter((opt) => opt.value !== "").map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="edit-stage" className="mb-1 block text-xs font-medium text-gray-600">
            Etapa
          </label>
          <select
            id="edit-stage"
            value={stage}
            onChange={(e) => setStage(e.target.value as CandidateStage)}
            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
            aria-label="Seleccionar etapa"
          >
            {STAGE_OPTIONS.filter((opt) => opt.value !== "").map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={handleCancel}
          className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400"
        >
          Cancelar
        </button>
        <button
          type="button"
          onClick={handleSave}
          disabled={isSaving}
          className="rounded-lg bg-blue-600 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSaving ? "Guardando..." : "Guardar"}
        </button>
      </div>
    </div>
  );
}
