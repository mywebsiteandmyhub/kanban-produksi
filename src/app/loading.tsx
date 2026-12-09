// Skeleton ini meniru susunan halaman utama (header, form, 3 kolom)
// supaya tidak ada "lompatan" layout saat konten asli muncul.

const dots = ["bg-slate-300", "bg-amber-300", "bg-emerald-300"];
const cardsPerColumn = [2, 3, 1];

export default function Loading() {
  return (
    <main
      className="min-h-screen bg-slate-100"
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <span className="sr-only">Memuat papan tugas...</span>

      {/* Header */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 motion-safe:animate-pulse sm:px-6">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-slate-200" />
            <div className="space-y-2">
              <div className="h-3.5 w-36 rounded bg-slate-200" />
              <div className="h-3 w-24 rounded bg-slate-100" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden h-8 w-8 rounded-full bg-slate-200 sm:block" />
            <div className="h-8 w-16 rounded-lg bg-slate-200" />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-6 motion-safe:animate-pulse sm:px-6">
        {/* Form tambah tugas */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2.5">
            <div className="h-7 w-7 rounded-md bg-slate-200" />
            <div className="h-4 w-40 rounded bg-slate-200" />
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <div className="h-3.5 w-20 rounded bg-slate-200" />
              <div className="h-10 rounded-lg bg-slate-100" />
            </div>
            <div className="space-y-2">
              <div className="h-3.5 w-20 rounded bg-slate-200" />
              <div className="h-10 rounded-lg bg-slate-100" />
            </div>
          </div>
          <div className="mt-5 flex justify-end gap-2">
            <div className="h-10 w-20 rounded-lg bg-slate-100" />
            <div className="h-10 w-28 rounded-lg bg-slate-200" />
          </div>
        </div>

        {/* 3 kolom papan */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {dots.map((dot, i) => (
            <div
              key={i}
              className="min-h-[320px] rounded-xl bg-slate-200/60 p-3"
            >
              <div className="mb-3 flex items-center justify-between px-1.5">
                <div className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${dot}`} />
                  <div className="h-3.5 w-20 rounded bg-slate-300/70" />
                </div>
                <div className="h-5 w-7 rounded-full bg-slate-300/70" />
              </div>

              <div className="space-y-3">
                {Array.from({ length: cardsPerColumn[i] }).map((_, j) => (
                  <div
                    key={j}
                    className="space-y-2.5 rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
                  >
                    <div className="h-3.5 w-3/4 rounded bg-slate-200" />
                    <div className="h-3 w-full rounded bg-slate-100" />
                    <div className="h-3 w-2/3 rounded bg-slate-100" />
                    <div className="flex gap-1.5 border-t border-slate-100 pt-3">
                      <div className="h-6 w-16 rounded-md bg-slate-100" />
                      <div className="h-6 w-14 rounded-md bg-slate-100" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}