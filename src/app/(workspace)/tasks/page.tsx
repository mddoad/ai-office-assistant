import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Task } from "@/lib/task-types";
import { TaskManager } from "@/components/tasks/task-manager";

export default async function TasksPage() {
  const supabase = await createClient();
  const authResult = await supabase.auth.getUser().catch(() => null);

  if (!authResult || authResult.error || !authResult.data.user) {
    redirect("/login");
  }

  let tasks: Task[];

  try {
    const result = await supabase
      .from("tasks")
      .select(
        "id, title, description, priority, status, due_date, category, updated_at",
      )
      .eq("user_id", authResult.data.user.id)
      .order("created_at", { ascending: false });

    if (result.error || !result.data) {
      throw new Error();
    }

    tasks = result.data.map((task): Task => ({
      id: task.id,
      title: task.title,
      description: task.description,
      priority: task.priority,
      status: task.status,
      due_date: task.due_date,
      category: task.category,
      updated_at: task.updated_at,
    }));
  } catch {
    throw new Error("Unable to load tasks.");
  }

  const summary = [
    {
      label: "Total Tasks",
      value: tasks.length,
      detail: "Across your workspace",
    },
    {
      label: "Pending Tasks",
      value: tasks.filter((task) => task.status === "pending").length,
      detail: "Ready for your attention",
    },
    {
      label: "In Progress",
      value: tasks.filter((task) => task.status === "in_progress").length,
      detail: "Currently being worked on",
    },
    {
      label: "Completed",
      value: tasks.filter((task) => task.status === "completed").length,
      detail: "Finished tasks",
    },
  ];

  return <TaskManager tasks={tasks} summary={summary} />;
}
