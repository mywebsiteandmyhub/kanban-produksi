import { z } from "zod";

export const taskSchema = z.object({
  title: z.string().min(3, "Judul tugas minimal 3 karakter"),
  description: z.string().optional(),
  status: z.enum(["todo", "in_progress", "done"]).default("todo"),
});

export type TaskInput = z.infer<typeof taskSchema>;
