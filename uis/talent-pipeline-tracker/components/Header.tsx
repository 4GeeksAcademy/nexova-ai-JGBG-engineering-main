// components/Header.tsx
"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2" aria-label="Ir al inicio">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-900">
              <span className="text-sm font-bold text-white">N</span>
            </div>
            <div>
              <span className="text-base font-bold text-blue-900">Nexova</span>
              <span className="ml-2 text-xs font-medium text-gray-400 hidden sm:inline">
                Talent Pipeline Tracker
              </span>
            </div>
          </Link>
        </div>

        <nav className="flex items-center gap-4" aria-label="Navegación principal">
          <Link
            href="/"
            className="text-sm font-medium text-gray-600 transition-colors hover:text-blue-900"
          >
            Dashboard
          </Link>
          <Link
            href="/candidates/new"
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Nueva candidatura
          </Link>
        </nav>
      </div>
    </header>
  );
}
