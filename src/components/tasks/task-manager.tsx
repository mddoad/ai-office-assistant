"use client";

import {
  useActionState,
  useEffect,
  useId,
  useRef,
  type ReactNode,
} from "react";
import { EmptyState } from "@/components/async-state";
import {
  changeTaskStatus,
  completeTask,
  createTask,
  deleteTask,
  updateTask,
} from "@/app/actions/tasks";
import type { Task, TaskPriority, TaskStatus } from "@/lib/task-types";

type SummaryCardData = {
  label: string;
  value: number;
  detail: string;
};

type TaskActionResult = {
  success: boolean;
  message: string;
};

type ActionState = {
  status: "idle" | "success" | "error";
  message: string;
};

type TaskAction = (formData: FormData) => Promise<TaskActionResult>;

const initialActionState: ActionState = {
  status: "idle",
  message: "",
};

const statusLabels: Record<TaskStatus, string> = {
  pending: "Pending",
  in_progress: "In Progress",
  completed: "Completed",
};

const statusClasses: Record<TaskStatus, string> = {
  pending: "bg-background text-muted-foreground ring-1 ring-inset ring-border",
  in_progress: "bg-primary/5 text-primary",
  completed: "bg-emerald-50 text-emerald-700",
};

const priorityLabels: Record<TaskPriority, string> = {
  high: "High",
  medium: "Medium",
  low: "Low",
};

const priorityClasses: Record<TaskPriority, string> = {
  high: "bg-rose-50 text-rose-700",
  medium: "bg-amber-50 text-amber-700",
  low: "bg-background text-muted-foreground ring-1 ring-inset ring-border",
};

function useTaskAction(action: TaskAction) {
  return useActionState(
    async (_previousState: ActionState, formData: FormData) => {
      const result = await action(formData);

      return {
        status: result.success ? "success" : "error",
        message: result.message,
      } satisfies ActionState;
    },
    initialActionState,
  );
}

function ActionFeedback({ state }: { state: ActionState }) {
  if (state.status === "idle" || !state.message) {
    return null;
  }

  return (
    <p
      role={state.status === "error" ? "alert" : "status"}
      aria-live="polite"
      className={`text-sm ${
        state.status === "error" ? "text-rose-700" : "text-emerald-700"
      }`}
    >
      {state.message}
    </p>
  );
}

function TaskFields({ task, idPrefix }: { task?: Task; idPrefix: string }) {
  const titleId = `${idPrefix}-title`;
  const descriptionId = `${idPrefix}-description`;
  const priorityId = `${idPrefix}-priority`;
  const statusId = `${idPrefix}-status`;
  const dueDateId = `${idPrefix}-due-date`;
  const categoryId = `${idPrefix}-category`;

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label
          htmlFor={titleId}
          className="mb-1.5 block text-sm font-medium text-foreground"
        >
          Title
        </label>
        <input
          id={titleId}
          name="title"
          required
          maxLength={200}
          defaultValue={task?.title ?? ""}
          className="min-h-11 w-full rounded-control border border-border bg-surface px-3 text-sm text-foreground"
        />
      </div>
      <div className="sm:col-span-2">
        <label
          htmlFor={descriptionId}
          className="mb-1.5 block text-sm font-medium text-foreground"
        >
          Description
        </label>
        <textarea
          id={descriptionId}
          name="description"
          rows={3}
          maxLength={5000}
          defaultValue={task?.description ?? ""}
          className="w-full rounded-control border border-border bg-surface px-3 py-2 text-sm text-foreground"
        />
      </div>
      <div>
        <label
          htmlFor={priorityId}
          className="mb-1.5 block text-sm font-medium text-foreground"
        >
          Priority
        </label>
        <select
          id={priorityId}
          name="priority"
          required
          defaultValue={task?.priority ?? "medium"}
          className="min-h-11 w-full rounded-control border border-border bg-surface px-3 text-sm text-foreground"
        >
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>
      <div>
        <label
          htmlFor={statusId}
          className="mb-1.5 block text-sm font-medium text-foreground"
        >
          Status
        </label>
        <select
          id={statusId}
          name="status"
          required
          defaultValue={task?.status ?? "pending"}
          className="min-h-11 w-full rounded-control border border-border bg-surface px-3 text-sm text-foreground"
        >
          <option value="pending">Pending</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>
      <div>
        <label
          htmlFor={dueDateId}
          className="mb-1.5 block text-sm font-medium text-foreground"
        >
          Due date
        </label>
        <input
          id={dueDateId}
          name="due_date"
          type="date"
          defaultValue={task?.due_date ?? ""}
          className="min-h-11 w-full rounded-control border border-border bg-surface px-3 text-sm text-foreground"
        />
      </div>
      <div>
        <label
          htmlFor={categoryId}
          className="mb-1.5 block text-sm font-medium text-foreground"
        >
          Category
        </label>
        <input
          id={categoryId}
          name="category"
          maxLength={100}
          defaultValue={task?.category ?? ""}
          className="min-h-11 w-full rounded-control border border-border bg-surface px-3 text-sm text-foreground"
        />
      </div>
    </div>
  );
}

function CreateTaskForm() {
  const idPrefix = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction, isPending] = useTaskAction(createTask);

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
    }
  }, [state.status]);

  return (
    <section
      aria-labelledby="create-task-heading"
      className="rounded-card border border-border bg-surface p-5 shadow-sm sm:p-6"
    >
      <h2
        id="create-task-heading"
        className="text-lg font-semibold text-foreground"
      >
        Add a task
      </h2>
      <form
        ref={formRef}
        action={formAction}
        className="mt-4 space-y-4"
        aria-busy={isPending}
      >
        <TaskFields idPrefix={idPrefix} />
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="submit"
            disabled={isPending}
            className="min-h-11 rounded-control bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-primary/90 disabled:cursor-wait disabled:opacity-70"
          >
            {isPending ? "Adding task..." : "Add task"}
          </button>
          <ActionFeedback state={state} />
        </div>
      </form>
    </section>
  );
}

function EditTaskForm({ task }: { task: Task }) {
  const idPrefix = useId();
  const [state, formAction, isPending] = useTaskAction(updateTask);

  return (
    <details className="mt-4 border-t border-border pt-4">
      <summary className="cursor-pointer text-sm font-medium text-primary focus-visible:outline-offset-2">
        Edit task
      </summary>
      <form
        action={formAction}
        className="mt-4 space-y-4"
        aria-busy={isPending}
      >
        <input type="hidden" name="id" value={task.id} />
        <TaskFields task={task} idPrefix={idPrefix} />
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="submit"
            disabled={isPending}
            className="min-h-11 rounded-control bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-primary/90 disabled:cursor-wait disabled:opacity-70"
          >
            {isPending ? "Saving..." : "Save changes"}
          </button>
          <ActionFeedback state={state} />
        </div>
      </form>
    </details>
  );
}

function TaskStatusForm({ task }: { task: Task }) {
  const statusId = useId();
  const [state, formAction, isPending] = useTaskAction(changeTaskStatus);

  return (
    <form
      action={formAction}
      className="flex flex-col gap-2 sm:flex-row sm:items-end"
      aria-busy={isPending}
    >
      <input type="hidden" name="id" value={task.id} />
      <div className="min-w-36">
        <label
          htmlFor={statusId}
          className="mb-1 block text-xs font-medium text-muted-foreground"
        >
          Change status
        </label>
        <select
          id={statusId}
          name="status"
          defaultValue={task.status}
          className="min-h-10 w-full rounded-control border border-border bg-surface px-3 text-sm text-foreground"
        >
          <option value="pending">Pending</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>
      <button
        type="submit"
        disabled={isPending}
        className="min-h-10 rounded-control border border-border bg-background px-3 text-sm font-medium text-foreground hover:bg-background/70 disabled:cursor-wait disabled:opacity-70"
      >
        {isPending ? "Updating..." : "Update status"}
      </button>
      <ActionFeedback state={state} />
    </form>
  );
}

function CompleteTaskForm({ task }: { task: Task }) {
  const [state, formAction, isPending] = useTaskAction(completeTask);

  if (task.status === "completed") {
    return null;
  }

  return (
    <form
      action={formAction}
      className="flex flex-col gap-2 sm:flex-row sm:items-center"
      aria-busy={isPending}
    >
      <input type="hidden" name="id" value={task.id} />
      <button
        type="submit"
        disabled={isPending}
        aria-label={`Mark ${task.title} as completed`}
        className="min-h-10 rounded-control border border-border bg-background px-3 text-sm font-medium text-foreground hover:bg-background/70 disabled:cursor-wait disabled:opacity-70"
      >
        {isPending ? "Completing..." : "Mark completed"}
      </button>
      <ActionFeedback state={state} />
    </form>
  );
}

function DeleteTaskForm({ task }: { task: Task }) {
  const [state, formAction, isPending] = useTaskAction(deleteTask);

  return (
    <form
      action={formAction}
      onSubmit={(event) => {
        if (!window.confirm(`Delete "${task.title}"? This cannot be undone.`)) {
          event.preventDefault();
        }
      }}
      className="flex flex-col gap-2 sm:flex-row sm:items-center"
      aria-busy={isPending}
    >
      <input type="hidden" name="id" value={task.id} />
      <button
        type="submit"
        disabled={isPending}
        aria-label={`Delete ${task.title}`}
        className="min-h-10 rounded-control border border-rose-200 bg-rose-50 px-3 text-sm font-medium text-rose-800 hover:bg-rose-100 disabled:cursor-wait disabled:opacity-70"
      >
        {isPending ? "Deleting..." : "Delete"}
      </button>
      <ActionFeedback state={state} />
    </form>
  );
}

function TaskBadge({
  children,
  className,
}: {
  children: ReactNode;
  className: string;
}) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-xs font-medium ${className}`}
    >
      {children}
    </span>
  );
}

function formatDueDate(value: string | null): string {
  if (!value) {
    return "Not set";
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00.000Z`));
}

function TaskItem({ task }: { task: Task }) {
  return (
    <li>
      <article className="rounded-card border border-border bg-surface p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <h3 className="font-semibold text-foreground">{task.title}</h3>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              {task.description || "No description"}
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <TaskBadge className={priorityClasses[task.priority]}>
              {priorityLabels[task.priority]} priority
            </TaskBadge>
            <TaskBadge className={statusClasses[task.status]}>
              {statusLabels[task.status]}
            </TaskBadge>
          </div>
        </div>

        <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-4 text-sm">
          <div>
            <dt className="text-xs text-muted-foreground">Due date</dt>
            <dd className="mt-1 font-medium text-foreground">
              {formatDueDate(task.due_date)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Category</dt>
            <dd className="mt-1 font-medium text-foreground">
              {task.category || "Uncategorized"}
            </dd>
          </div>
        </dl>

        <div className="mt-5 flex flex-col gap-3 border-t border-border pt-4">
          <TaskStatusForm key={`${task.id}-${task.status}`} task={task} />
          <div className="flex flex-col gap-3 sm:flex-row">
            <CompleteTaskForm task={task} />
            <DeleteTaskForm task={task} />
          </div>
        </div>

        <EditTaskForm
          key={`${task.id}-${task.updated_at}`}
          task={task}
        />
      </article>
    </li>
  );
}

function SummaryCard({
  label,
  value,
  detail,
}: SummaryCardData) {
  return (
    <article className="rounded-card border border-border bg-surface p-5 shadow-sm">
      <h2 className="text-sm font-medium text-muted-foreground">{label}</h2>
      <p className="mt-4 text-3xl font-semibold tracking-tight text-foreground">
        {value}
      </p>
      <p className="mt-1 text-sm text-muted-foreground">{detail}</p>
    </article>
  );
}

export function TaskManager({
  tasks,
  summary,
}: {
  tasks: Task[];
  summary: SummaryCardData[];
}) {
  return (
    <div className="flex flex-1 flex-col gap-8 bg-background px-5 py-8 sm:px-8 lg:px-10">
      <header>
        <p className="text-sm font-semibold text-primary">TASKS</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
          My Tasks
        </h1>
        <p className="mt-2 text-sm text-muted-foreground sm:text-base">
          Organize and track your office work.
        </p>
      </header>

      <CreateTaskForm />

      <section
        aria-label="Task summary"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {summary.map((card) => (
          <SummaryCard key={card.label} {...card} />
        ))}
      </section>

      <section
        aria-label="Search and filter tasks"
        className="grid gap-3 rounded-card border border-border bg-surface p-4 shadow-sm md:grid-cols-[minmax(0,1fr)_180px_180px] md:items-end"
      >
        <div className="min-w-0">
          <label
            htmlFor="task-search"
            className="mb-1.5 block text-xs font-medium text-muted-foreground"
          >
            Search
          </label>
          <input
            id="task-search"
            type="search"
            readOnly
            placeholder="Search tasks..."
            aria-label="Search tasks (preview only)"
            className="h-11 w-full rounded-control border border-border bg-surface px-3 text-sm text-foreground placeholder:text-muted-foreground"
          />
        </div>
        <div>
          <label
            htmlFor="status-filter"
            className="mb-1.5 block text-xs font-medium text-muted-foreground"
          >
            Status
          </label>
          <select
            id="status-filter"
            disabled
            defaultValue="All statuses"
            className="h-11 w-full rounded-control border border-border bg-surface px-3 text-sm text-foreground disabled:cursor-default disabled:opacity-100"
          >
            <option>All statuses</option>
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
        </div>
        <div>
          <label
            htmlFor="priority-filter"
            className="mb-1.5 block text-xs font-medium text-muted-foreground"
          >
            Priority
          </label>
          <select
            id="priority-filter"
            disabled
            defaultValue="All priorities"
            className="h-11 w-full rounded-control border border-border bg-surface px-3 text-sm text-foreground disabled:cursor-default disabled:opacity-100"
          >
            <option>All priorities</option>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </div>
      </section>

      <section aria-labelledby="task-list-heading">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2
            id="task-list-heading"
            className="text-lg font-semibold text-foreground"
          >
            All tasks
          </h2>
          <p className="text-sm text-muted-foreground">
            {tasks.length} tasks
          </p>
        </div>
        {tasks.length > 0 ? (
          <ul className="grid gap-4 xl:grid-cols-2">
            {tasks.map((task) => (
              <TaskItem key={task.id} task={task} />
            ))}
          </ul>
        ) : (
          <EmptyState
            icon="tasks"
            title="No tasks yet"
            description="When you add tasks to your workspace, they will show up here."
          />
        )}
      </section>
    </div>
  );
}
