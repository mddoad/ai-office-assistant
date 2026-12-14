"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { validateRequest } from "@/lib/server/validation";
import { createClient } from "@/lib/supabase/server";
import { TASK_PRIORITIES, TASK_STATUSES, type TaskStatus } from "@/lib/task-types";

type TaskActionResult = {
  success: boolean;
  message: string;
};

const TaskFieldsSchema = z
  .object({
    title: z.string().trim().min(1).max(200),
    description: z.string().max(5000).nullable(),
    priority: z.enum(TASK_PRIORITIES),
    status: z.enum(TASK_STATUSES),
    due_date: z.string().nullable().refine(
      (value) => value === null || isValidCalendarDate(value),
    ),
    category: z.string().max(100).nullable(),
  })
  .strict();

const CreateTaskSchema = TaskFieldsSchema;
const UpdateTaskSchema = TaskFieldsSchema.extend({
  id: z.string().uuid(),
}).strict();
const TaskIdSchema = z.object({ id: z.string().uuid() }).strict();
const TaskStatusSchema = z
  .object({
    id: z.string().uuid(),
    status: z.enum(TASK_STATUSES),
  })
  .strict();

const INVALID_TASK_MESSAGE = "Check the task details and try again.";
const TASK_NOT_AVAILABLE_MESSAGE =
  "That task could not be found or is no longer available.";
const SIGN_IN_REQUIRED_MESSAGE = "Sign in again to manage your tasks.";

function isValidCalendarDate(value: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);

  if (!match) {
    return false;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  if (year < 1 || month < 1 || month > 12) {
    return false;
  }

  const isLeapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  const daysInMonth = [
    31,
    isLeapYear ? 29 : 28,
    31,
    30,
    31,
    30,
    31,
    31,
    30,
    31,
    30,
    31,
  ];

  return day >= 1 && day <= daysInMonth[month - 1];
}

function optionalText(formData: FormData, name: string): unknown {
  const value = formData.get(name);

  if (value === null) {
    return null;
  }

  if (typeof value !== "string") {
    return value;
  }

  const trimmedValue = value.trim();
  return trimmedValue || null;
}

function taskFields(formData: FormData, defaultStatus?: TaskStatus) {
  return {
    title: formData.get("title"),
    description: optionalText(formData, "description"),
    priority: formData.get("priority"),
    status: formData.get("status") ?? defaultStatus,
    due_date: optionalText(formData, "due_date"),
    category: optionalText(formData, "category"),
  };
}

async function getAuthenticatedContext() {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.getUser();

    if (error || !data.user) {
      return null;
    }

    return { supabase, userId: data.user.id };
  } catch {
    return null;
  }
}

type AuthenticatedContext = NonNullable<
  Awaited<ReturnType<typeof getAuthenticatedContext>>
>;

export async function createTask(
  formData: FormData,
): Promise<TaskActionResult> {
  const context = await getAuthenticatedContext();

  if (!context) {
    return { success: false, message: SIGN_IN_REQUIRED_MESSAGE };
  }

  const validation = validateRequest(
    CreateTaskSchema,
    taskFields(formData, "pending"),
  );

  if (!validation.success) {
    return { success: false, message: INVALID_TASK_MESSAGE };
  }

  try {
    const { error } = await context.supabase.from("tasks").insert({
      ...validation.data,
      user_id: context.userId,
    });

    if (error) {
      return { success: false, message: "We couldn't create that task." };
    }
  } catch {
    return { success: false, message: "We couldn't create that task." };
  }

  revalidatePath("/tasks");
  return { success: true, message: "Task created." };
}

export async function updateTask(
  formData: FormData,
): Promise<TaskActionResult> {
  const context = await getAuthenticatedContext();

  if (!context) {
    return { success: false, message: SIGN_IN_REQUIRED_MESSAGE };
  }

  const validation = validateRequest(UpdateTaskSchema, {
    ...taskFields(formData),
    id: formData.get("id"),
  });

  if (!validation.success) {
    return { success: false, message: INVALID_TASK_MESSAGE };
  }

  const { id, ...task } = validation.data;
  let data: { id: string } | null;
  try {
    const result = await context.supabase
      .from("tasks")
      .update(task)
      .eq("id", id)
      .eq("user_id", context.userId)
      .select("id")
      .maybeSingle();

    if (result.error) {
      return { success: false, message: "We couldn't update that task." };
    }

    data = result.data;
  } catch {
    return { success: false, message: "We couldn't update that task." };
  }

  if (!data) {
    return { success: false, message: TASK_NOT_AVAILABLE_MESSAGE };
  }

  revalidatePath("/tasks");
  return { success: true, message: "Task updated." };
}

async function setTaskStatus(
  context: AuthenticatedContext,
  id: string,
  status: TaskStatus,
): Promise<TaskActionResult> {
  let data: { id: string } | null;
  try {
    const result = await context.supabase
      .from("tasks")
      .update({ status })
      .eq("id", id)
      .eq("user_id", context.userId)
      .select("id")
      .maybeSingle();

    if (result.error) {
      return { success: false, message: "We couldn't update that task." };
    }

    data = result.data;
  } catch {
    return { success: false, message: "We couldn't update that task." };
  }

  if (!data) {
    return { success: false, message: TASK_NOT_AVAILABLE_MESSAGE };
  }

  revalidatePath("/tasks");
  return { success: true, message: "Task status updated." };
}

export async function changeTaskStatus(
  formData: FormData,
): Promise<TaskActionResult> {
  const context = await getAuthenticatedContext();

  if (!context) {
    return { success: false, message: SIGN_IN_REQUIRED_MESSAGE };
  }

  const validation = validateRequest(TaskStatusSchema, {
    id: formData.get("id"),
    status: formData.get("status"),
  });

  if (!validation.success) {
    return { success: false, message: INVALID_TASK_MESSAGE };
  }

  return setTaskStatus(context, validation.data.id, validation.data.status);
}

export async function completeTask(
  formData: FormData,
): Promise<TaskActionResult> {
  const context = await getAuthenticatedContext();

  if (!context) {
    return { success: false, message: SIGN_IN_REQUIRED_MESSAGE };
  }

  const validation = validateRequest(TaskIdSchema, {
    id: formData.get("id"),
  });

  if (!validation.success) {
    return { success: false, message: INVALID_TASK_MESSAGE };
  }

  return setTaskStatus(context, validation.data.id, "completed");
}

export async function deleteTask(
  formData: FormData,
): Promise<TaskActionResult> {
  const context = await getAuthenticatedContext();

  if (!context) {
    return { success: false, message: SIGN_IN_REQUIRED_MESSAGE };
  }

  const validation = validateRequest(TaskIdSchema, {
    id: formData.get("id"),
  });

  if (!validation.success) {
    return { success: false, message: INVALID_TASK_MESSAGE };
  }

  let data: { id: string } | null;
  try {
    const result = await context.supabase
      .from("tasks")
      .delete()
      .eq("id", validation.data.id)
      .eq("user_id", context.userId)
      .select("id")
      .maybeSingle();

    if (result.error) {
      return { success: false, message: "We couldn't delete that task." };
    }

    data = result.data;
  } catch {
    return { success: false, message: "We couldn't delete that task." };
  }

  if (!data) {
    return { success: false, message: TASK_NOT_AVAILABLE_MESSAGE };
  }

  revalidatePath("/tasks");
  return { success: true, message: "Task deleted." };
}
