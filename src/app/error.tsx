"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  // Catat error ke console supaya mudah dilacak saat debugging
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <div
        role="alert"
        className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm"
      >
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
          <svg
            viewBox="0 0 24 24"
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
        </span>

        <h2 className="mt-5 text-xl font-semibold tracking-tight text-slate-900">
          Papan tugas gagal dimuat
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Ada masalah saat memproses halaman ini. Coba lagi, dan kalau masih
          gagal, muat ulang halaman atau hubungi admin tim.
        </p>

        {error.message && (
          <div className="mt-5 rounded-lg border border-red-100 bg-red-50 px-3.5 py-2.5 text-left">
            <p className="text-xs font-medium text-red-800">Detail kesalahan</p>
            <p className="mt-1 break-words font-mono text-xs text-red-700">
              {error.message}
            </p>
            {error.digest && (
              <p className="mt-1.5 font-mono text-xs text-red-500">
                Kode: {error.digest}
              </p>
            )}
          </div>
        )}

        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
          <button
            onClick={() => reset()}
            className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-500/30"
          >
            Coba lagi
          </button>
          <button
            onClick={() => window.location.reload()}
            className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-slate-300/50"
          >
            Muat ulang halaman
          </button>
        </div>
      </div>
    </main>
  );
}