// components/LoadingState.tsx
"use client";

interface LoadingStateProps {
  message?: string;
}

export default function LoadingState({ message = "Cargando..." }: LoadingStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16" role="status" aria-live="polite">
      <div className="relative mb-4">
        <div className="h-12 w-12 rounded-full border-4 border-gray-200" />
        <div className="absolute left-0 top-0 h-12 w-12 animate-spin rounded-full border-4 border-transparent border-t-blue-600" />
      </div>
      <p className="text-sm text-gray-500">{message}</p>
    </div>
  );
}
