"use client";

import { useState, useEffect } from "react";
import { authClient } from "@/lib/auth-client";
import TaskForm from "@/components/TaskForm";

type Task = {
  id: number;
  title: string;
  description: string | null;
  status: "todo" | "in_progress" | "done";
};

// Konfigurasi tampilan tiap kolom (warna = status, jadi ikut berfungsi sebagai info)
const columns = [
  {
    key: "todo",
    label: "To Do",
    hint: "Belum dikerjakan",
    dot: "bg-slate-400",
    cardBar: "border-l-slate-400",
    badge: "bg-slate-200 text-slate-700",
    moveBtn: "bg-slate-100 text-slate-700 hover:bg-slate-200",
  },
  {
    key: "in_progress",
    label: "In Progress",
    hint: "Sedang dikerjakan",
    dot: "bg-amber-500",
    cardBar: "border-l-amber-500",
    badge: "bg-amber-100 text-amber-800",
    moveBtn: "bg-amber-50 text-amber-800 hover:bg-amber-100",
  },
  {
    key: "done",
    label: "Done",
    hint: "Sudah selesai",
    dot: "bg-emerald-500",
    cardBar: "border-l-emerald-500",
    badge: "bg-emerald-100 text-emerald-800",
    moveBtn: "bg-emerald-50 text-emerald-800 hover:bg-emerald-100",
  },
] as const;

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/15";

export default function Home() {
  const { data: session, isPending } = authClient.useSession();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [authError, setAuthError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const fetchTasks = async () => {
    const res = await fetch("/api/tasks");
    if (res.ok) {
      const data = await res.json();
      setTasks(data);
    }
  };

  useEffect(() => {
    if (session) fetchTasks();
  }, [session]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setSubmitting(true);
    if (isRegister) {
      const { error } = await authClient.signUp.email({ email, password, name });
      if (error) setAuthError(error.message || "Gagal mendaftar");
    } else {
      const { error } = await authClient.signIn.email({ email, password });
      if (error) setAuthError(error.message || "Email atau password salah");
    }
    setSubmitting(false);
  };

  const updateStatus = async (id: number, status: Task["status"]) => {
    await fetch(`/api/tasks/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    fetchTasks();
  };

  const deleteTask = async (id: number) => {
    await fetch(`/api/tasks/${id}`, { method: "DELETE" });
    fetchTasks();
  };

  // ───────── Loading sesi ─────────
  if (isPending) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="flex items-center gap-3 text-sm text-slate-500">
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-slate-300 border-t-indigo-600" />
          Memuat sesi...
        </div>
      </div>
    );
  }

  // ───────── Login / Register ─────────
  if (!session) {
    return (
      <div className="grid min-h-screen bg-white lg:grid-cols-2">
        {/* Panel kiri: preview papan kanban mini (hanya desktop) */}
        <aside className="relative hidden overflow-hidden bg-slate-900 p-12 text-white lg:flex lg:flex-col lg:justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="3" width="5" height="18" rx="1.5" />
                <rect x="10" y="3" width="5" height="11" rx="1.5" />
                <rect x="17" y="3" width="4" height="14" rx="1.5" />
              </svg>
            </span>
            <span className="text-lg font-semibold tracking-tight">Kanban Tim</span>
          </div>

          <div>
            <h2 className="max-w-md text-4xl font-semibold leading-tight tracking-tight">
              Semua tugas tim, terlihat dalam satu papan.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Catat tugas, pindahkan antar kolom, dan lihat mana yang masih
              menunggu, sedang jalan, atau sudah selesai.
            </p>

            {/* Mini board dekoratif */}
            <div className="mt-10 grid max-w-md grid-cols-3 gap-3" aria-hidden="true">
              {[
                { dot: "bg-slate-400", cards: [3, 2] },
                { dot: "bg-amber-400", cards: [2, 3, 2] },
                { dot: "bg-emerald-400", cards: [3] },
              ].map((col, i) => (
                <div key={i} className="rounded-xl bg-white/5 p-2.5 ring-1 ring-white/10">
                  <div className="mb-2.5 flex items-center gap-1.5">
                    <span className={`h-2 w-2 rounded-full ${col.dot}`} />
                    <span className="h-1.5 w-10 rounded bg-white/20" />
                  </div>
                  <div className="space-y-2">
                    {col.cards.map((lines, j) => (
                      <div key={j} className="space-y-1.5 rounded-md bg-white/10 p-2">
                        <span className="block h-1.5 w-4/5 rounded bg-white/50" />
                        {lines > 2 && <span className="block h-1.5 w-3/5 rounded bg-white/25" />}
                        {lines > 1 && <span className="block h-1.5 w-2/5 rounded bg-white/25" />}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="text-xs text-slate-500">Kanban Board Tim</p>
        </aside>

        {/* Panel kanan: form */}
        <main className="flex items-center justify-center px-6 py-12">
          <div className="w-full max-w-sm">
            <div className="mb-8 flex items-center gap-2.5 lg:hidden">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="3" width="5" height="18" rx="1.5" />
                  <rect x="10" y="3" width="5" height="11" rx="1.5" />
                  <rect x="17" y="3" width="4" height="14" rx="1.5" />
                </svg>
              </span>
              <span className="text-lg font-semibold tracking-tight text-slate-900">Kanban Tim</span>
            </div>

            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              {isRegister ? "Buat akun baru" : "Masuk ke papan tim"}
            </h1>
            <p className="mt-1.5 text-sm text-slate-500">
              {isRegister
                ? "Isi data di bawah untuk mulai mengatur tugas."
                : "Masukkan email dan password akun kamu."}
            </p>

            {authError && (
              <div
                role="alert"
                className="mt-5 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
              >
                <svg viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9 6a1 1 0 112 0v4a1 1 0 11-2 0V6zm1 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                </svg>
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleAuth} className="mt-6 space-y-4">
              {isRegister && (
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-700">
                    Nama lengkap
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Contoh: Budi Santoso"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={inputClass}
                    required
                  />
                </div>
              )}
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-700">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="nama@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass}
                  required
                />
              </div>
              <div>
                <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-slate-700">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  placeholder="Minimal 8 karakter"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={inputClass}
                  required
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-500/30 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitting && (
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                )}
                {submitting ? "Memproses..." : isRegister ? "Daftar sekarang" : "Masuk"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-500">
              {isRegister ? "Sudah punya akun?" : "Belum punya akun?"}{" "}
              <button
                type="button"
                onClick={() => {
                  setIsRegister(!isRegister);
                  setAuthError("");
                }}
                className="font-semibold text-indigo-600 hover:text-indigo-700 hover:underline focus:outline-none focus-visible:underline"
              >
                {isRegister ? "Masuk di sini" : "Daftar dulu"}
              </button>
            </p>
          </div>
        </main>
      </div>
    );
  }

  // ───────── Papan Kanban ─────────
  const displayName = session.user.name || session.user.email;
  const initial = displayName.charAt(0).toUpperCase();

  return (
    <main className="min-h-screen bg-slate-100">
      {/* Header atas */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="3" width="5" height="18" rx="1.5" />
                <rect x="10" y="3" width="5" height="11" rx="1.5" />
                <rect x="17" y="3" width="4" height="14" rx="1.5" />
              </svg>
            </span>
            <div>
              <h1 className="text-base font-semibold leading-tight text-slate-900">Kanban Board Tim</h1>
              <p className="text-xs text-slate-500">{tasks.length} tugas di papan</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2.5 sm:flex">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700">
                {initial}
              </span>
              <div className="leading-tight">
                <p className="max-w-[180px] truncate text-sm font-medium text-slate-800">{displayName}</p>
                <p className="max-w-[180px] truncate text-xs text-slate-500">{session.user.email}</p>
              </div>
            </div>
            <button
              onClick={() => authClient.signOut()}
              className="rounded-lg border border-slate-300 px-3.5 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-slate-300/50"
            >
              Keluar
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <TaskForm onSuccess={fetchTasks} />

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {columns.map((col) => {
            const colTasks = tasks.filter((t) => t.status === col.key);
            return (
              <section
                key={col.key}
                aria-label={col.label}
                className="flex min-h-[320px] flex-col rounded-xl bg-slate-200/60 p-3"
              >
                <div className="mb-3 flex items-center justify-between px-1.5">
                  <div className="flex items-center gap-2">
                    <span className={`h-2.5 w-2.5 rounded-full ${col.dot}`} />
                    <h2 className="text-sm font-semibold text-slate-800">{col.label}</h2>
                  </div>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${col.badge}`}>
                    {colTasks.length}
                  </span>
                </div>

                <div className="flex-1 space-y-3">
                  {colTasks.length === 0 && (
                    <div className="flex h-28 items-center justify-center rounded-lg border-2 border-dashed border-slate-300 px-4 text-center text-sm text-slate-500">
                      {col.hint}: belum ada tugas
                    </div>
                  )}

                  {colTasks.map((task) => (
                    <article
                      key={task.id}
                      className={`rounded-lg border border-slate-200 border-l-4 bg-white p-4 shadow-sm transition hover:shadow-md ${col.cardBar}`}
                    >
                      <h3 className="text-sm font-semibold leading-snug text-slate-900">{task.title}</h3>
                      {task.description && (
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{task.description}</p>
                      )}

                      <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-3 text-xs">
                        <span className="mr-0.5 text-slate-400">Pindah ke</span>
                        {columns
                          .filter((c) => c.key !== col.key)
                          .map((target) => (
                            <button
                              key={target.key}
                              onClick={() => updateStatus(task.id, target.key)}
                              className={`rounded-md px-2 py-1 font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${target.moveBtn}`}
                            >
                              {target.label}
                            </button>
                          ))}
                        <button
                          onClick={() => deleteTask(task.id)}
                          className="ml-auto rounded-md px-2 py-1 font-medium text-red-600 transition hover:bg-red-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                        >
                          Hapus
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </main>
  );
}