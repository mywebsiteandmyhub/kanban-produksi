import { z } from "zod";
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { taskSchema, type TaskInput } from "@/lib/schema";

const inputBase =
  "w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:outline-none focus:ring-4";
const inputOk =
  "border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/15";
const inputError =
  "border-red-400 focus:border-red-500 focus:ring-red-500/15";

export default function TaskForm({ onSuccess }: { onSuccess: () => void }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<z.input<typeof taskSchema>, unknown, TaskInput>({
    resolver: zodResolver(taskSchema),
    defaultValues: { title: "", description: "", status: "todo" },
  });

  const onSubmit = async (data: TaskInput) => {
    const res = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (res.ok) {
      reset();
      onSuccess();
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <div className="mb-4 flex items-center gap-2.5">
        <span className="flex h-7 w-7 items-center justify-center rounded-md bg-indigo-50 text-indigo-600">
          <svg
            viewBox="0 0 20 20"
            className="h-4 w-4"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" />
          </svg>
        </span>
        <h3 className="text-base font-semibold text-slate-900">
          Tambah tugas baru
        </h3>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label
            htmlFor="task-title"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Judul tugas
          </label>
          <input
            id="task-title"
            {...register("title")}
            placeholder="Contoh: Desain halaman profil"
            aria-invalid={!!errors.title}
            aria-describedby={errors.title ? "task-title-error" : undefined}
            className={`${inputBase} ${errors.title ? inputError : inputOk}`}
          />
          {errors.title && (
            <p
              id="task-title-error"
              role="alert"
              className="mt-1.5 flex items-center gap-1.5 text-sm text-red-600"
            >
              <svg
                viewBox="0 0 20 20"
                className="h-4 w-4 shrink-0"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM9 6a1 1 0 112 0v4a1 1 0 11-2 0V6zm1 8a1 1 0 100-2 1 1 0 000 2z"
                  clipRule="evenodd"
                />
              </svg>
              {errors.title.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="task-description"
            className="mb-1.5 flex items-baseline justify-between text-sm font-medium text-slate-700"
          >
            Deskripsi
            <span className="text-xs font-normal text-slate-400">Opsional</span>
          </label>
          <input
            id="task-description"
            {...register("description")}
            placeholder="Catatan singkat soal tugas ini"
            className={`${inputBase} ${inputOk}`}
          />
        </div>
      </div>

      <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-slate-300/50"
        >
          Reset
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-indigo-500/30 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting && (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
          )}
          {isSubmitting ? "Menyimpan..." : "Simpan tugas"}
        </button>
      </div>
    </form>
  );
}