import { Hono } from "hono";
import { handle } from "hono/vercel";
import { zValidator } from "@hono/zod-validator";
import { eq, and } from "drizzle-orm";
import { db } from "@/db";
import { tasks } from "@/db/schema";
import { auth } from "@/lib/auth";
import { taskSchema } from "@/lib/schema";

type Variables = {
  userId: string;
};

const app = new Hono<{ Variables: Variables }>().basePath("/api/tasks");

// Middleware: Cek sesi login & simpan userId
app.use("*", async (c, next) => {
  const session = await auth.api.getSession({
    headers: c.req.raw.headers,
  });

  if (!session) {
    return c.json({ error: "Unauthorized - Silakan login terlebih dahulu" }, 401);
  }

  c.set("userId", session.user.id);
  await next();
});

// GET: Ambil hanya tugas milik user yang sedang login
app.get("/", async (c) => {
  const userId = c.get("userId");
  const userTasks = await db
    .select()
    .from(tasks)
    .where(eq(tasks.userId, userId));
  return c.json(userTasks);
});

// POST: Buat tugas baru terikat dengan userId
app.post("/", zValidator("json", taskSchema), async (c) => {
  const userId = c.get("userId");
  const data = c.req.valid("json");

  const [newTask] = await db
    .insert(tasks)
    .values({
      ...data,
      userId,
    })
    .returning();

  return c.json(newTask, 201);
});

// PATCH: Update status tugas (todo / in_progress / done) milik userId tersebut
app.patch("/:id", async (c) => {
  const userId = c.get("userId");
  const taskId = Number(c.req.param("id"));
  const { status } = await c.req.json();

  const [updated] = await db
    .update(tasks)
    .set({ status, updatedAt: new Date() })
    .where(and(eq(tasks.id, taskId), eq(tasks.userId, userId)))
    .returning();

  if (!updated) {
    return c.json({ error: "Tugas tidak ditemukan" }, 404);
  }

  return c.json(updated);
});

// DELETE: Hapus tugas hanya jika milik userId tersebut
app.delete("/:id", async (c) => {
  const userId = c.get("userId");
  const taskId = Number(c.req.param("id"));

  const [deleted] = await db
    .delete(tasks)
    .where(and(eq(tasks.id, taskId), eq(tasks.userId, userId)))
    .returning();

  if (!deleted) {
    return c.json({ error: "Tugas tidak ditemukan atau bukan milikmu" }, 404);
  }

  return c.json({ message: "Berhasil dihapus" });
});

export const GET = handle(app);
export const POST = handle(app);
export const PATCH = handle(app);
export const DELETE = handle(app);
