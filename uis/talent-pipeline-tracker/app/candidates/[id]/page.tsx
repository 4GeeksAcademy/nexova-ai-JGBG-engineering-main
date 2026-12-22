// app/candidates/[id]/page.tsx
import { Suspense } from "react";
import CandidateDetail from "@/components/CandidateDetail";

export const instant = false;

export default async function CandidateDetailPage(props: { params: Promise<{ id: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { id } = await props.params;
  const searchParams = await props.searchParams;
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(searchParams)) {
    if (typeof value === "string") query.set(key, value);
    else if (Array.isArray(value)) value.forEach((item) => query.append(key, item));
  }
  return (
    <Suspense fallback={<div className="flex justify-center py-20"><div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600" role="status"><span className="sr-only">Cargando...</span></div></div>}>
      <CandidateDetail id={id} returnQuery={query.toString()} />
    </Suspense>
  );
}
