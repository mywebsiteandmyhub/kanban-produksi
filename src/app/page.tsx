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

export default function Home() {
  const { data: session, isPending } = authClient.useSession();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [authError, setAuthError] = useState("");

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
    if (isRegister) {
      const { error } = await authClient.signUp.email({ email, password, name });
      if (error) setAuthError(error.message || "Gagal mendaftar");
    } else {
      const { error } = await authClient.signIn.email({ email, password });
      if (error) setAuthError(error.message || "Email atau password salah");
    }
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

  if (isPending) {
    return <p className="p-10 text-center text-gray-500">Memuat sesi...</p>;
  }

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="max-w-sm w-full p-6 bg-white border border-gray-200 rounded-xl shadow-sm space-y-4">
          <h1 className="text-xl font-bold text-gray-900">
            {isRegister ? "Daftar Akun Kanban" : "Login Kanban"}
          </h1>
          {authError && (
            <p className="text-xs text-red-600 bg-red-50 p-2 rounded border border-red-200">
              {authError}
            </p>
          )}
          <form onSubmit={handleAuth} className="space-y-3">
            {isRegister && (
              <input
                type="text"
                placeholder="Nama Lengkap"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-2.5 border border-gray-300 rounded-lg text-sm"
                required
              />
            )}
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-2.5 border border-gray-300 rounded-lg text-sm"
              required
            />
            <input
              type="password"
              placeholder="Password (min. 8 karakter)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-2.5 border border-gray-300 rounded-lg text-sm"
              required
            />
            <button
              type="submit"
              className="w-full py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
            >
              {isRegister ? "Daftar Sekarang" : "Masuk"}
            </button>
          </form>
          <button
            onClick={() => {
              setIsRegister(!isRegister);
              setAuthError("");
            }}
            className="text-xs text-blue-600 hover:underline block text-center w-full"
          >
            {isRegister ? "Sudah punya akun? Login di sini" : "Belum punya akun? Daftar dulu"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Kanban Board Tim</h1>
            <p className="text-xs text-gray-500">Login sebagai: {session.user.email}</p>
          </div>
          <button
            onClick={() => authClient.signOut()}
            className="px-3.5 py-1.5 border border-gray-300 rounded-lg text-xs font-medium text-gray-700 hover:bg-gray-100"
          >
            Logout
          </button>
        </div>

        <TaskForm onSuccess={fetchTasks} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {(["todo", "in_progress", "done"] as const).map((col) => (
            <div
              key={col}
              className="p-4 bg-gray-100 border border-gray-200 rounded-xl min-h-[320px]"
            >
              <h2 className="font-bold uppercase text-xs tracking-wider text-gray-600 mb-4">
                {col.replace("_", " ")} ({tasks.filter((t) => t.status === col).length})
              </h2>
              <div className="space-y-3">
                {tasks
                  .filter((t) => t.status === col)
                  .map((task) => (
                    <div
                      key={task.id}
                      className="p-4 bg-white border border-gray-200 rounded-lg shadow-sm space-y-2"
                    >
                      <p className="font-semibold text-gray-800 text-sm">{task.title}</p>
                      {task.description && (
                        <p className="text-xs text-gray-500">{task.description}</p>
                      )}
                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-gray-100 text-xs">
                        {col !== "todo" && (
                          <button
                            onClick={() => updateStatus(task.id, "todo")}
                            className="px-2 py-1 bg-gray-100 hover:bg-gray-200 rounded text-gray-700"
                          >
                            To Do
                          </button>
                        )}
                        {col !== "in_progress" && (
                          <button
                            onClick={() => updateStatus(task.id, "in_progress")}
                            className="px-2 py-1 bg-amber-50 hover:bg-amber-100 rounded text-amber-700"
                          >
                            Progress
                          </button>
                        )}
                        {col !== "done" && (
                          <button
                            onClick={() => updateStatus(task.id, "done")}
                            className="px-2 py-1 bg-emerald-50 hover:bg-emerald-100 rounded text-emerald-700"
                          >
                            Done
                          </button>
                        )}
                        <button
                          onClick={() => deleteTask(task.id)}
                          className="px-2 py-1 text-red-600 hover:bg-red-50 rounded ml-auto"
                        >
                          Hapus
                        </button>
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
