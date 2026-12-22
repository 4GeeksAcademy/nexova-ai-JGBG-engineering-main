// app/candidates/[id]/edit/page.tsx
import { Suspense } from "react";
import EditCandidate from "@/components/EditCandidate";

export const instant = false;

export default async function EditCandidatePage(props: { params: Promise<{ id: string }> }) {
  const { id } = await props.params;
  return (
    <Suspense fallback={<div className="flex justify-center py-20"><div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600" role="status"><span className="sr-only">Cargando...</span></div></div>}>
      <EditCandidate id={id} />
    </Suspense>
  );
}
