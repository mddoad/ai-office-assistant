import type { ReactNode } from "react";
import { EmptyState } from "@/components/async-state";

type TaskStatus = "Pending" | "In Progress" | "Completed";
type TaskPriority = "High" | "Medium" | "Low";

type Task = {
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string;
  category: string;
};

const tasks: Task[] = [
  {
    title: "Finalize client proposal",
    description: "Review the pricing section and prepare the final draft.",
    priority: "High",
    status: "In Progress",
    dueDate: "Dec 15",
    category: "Client Work",
  },
  {
    title: "Review Q4 budget forecast",
    description: "Check projected expenses before sharing with the team.",
    priority: "Medium",
    status: "Pending",
    dueDate: "Dec 16",
    category: "Finance",
  },
  {
    title: "Send onboarding pack",
    description: "Share the welcome materials with the new team member.",
    priority: "Low",
    status: "Completed",
    dueDate: "Dec 11",
    category: "HR",
  },
  {
    title: "Prepare product roadmap brief",
    description: "Summarize upcoming milestones for the planning session.",
    priority: "High",
    status: "Pending",
    dueDate: "Dec 18",
    category: "Planning",
  },
  {
    title: "Approve vendor invoice",
    description: "Confirm the billed services against the purchase order.",
    priority: "Medium",
    status: "In Progress",
    dueDate: "Dec 14",
    category: "Operations",
  },
  {
    title: "Archive meeting notes",
    description: "File last week's notes in the shared project folder.",
    priority: "Low",
    status: "Completed",
    dueDate: "Dec 10",
    category: "Administration",
  },
];

const statusClasses: Record<TaskStatus, string> = {
  Pending: "bg-background text-muted-foreground ring-1 ring-inset ring-border",
  "In Progress": "bg-primary/10 text-primary",
  Completed: "bg-emerald-50 text-emerald-700",
};

const priorityClasses: Record<TaskPriority, string> = {
  High: "bg-rose-50 text-rose-700",
  Medium: "bg-amber-50 text-amber-700",
  Low: "bg-background text-muted-foreground ring-1 ring-inset ring-border",
};

const summaryCards = [
  {
    label: "Total Tasks",
    value: tasks.length,
    detail: "Across your workspace",
  },
  {
    label: "Pending Tasks",
    value: tasks.filter((task) => task.status === "Pending").length,
    detail: "Ready for your attention",
  },
  {
    label: "In Progress",
    value: tasks.filter((task) => task.status === "In Progress").length,
    detail: "Currently being worked on",
  },
  {
    label: "Completed",
    value: tasks.filter((task) => task.status === "Completed").length,
    detail: "Finished tasks",
  },
];

function SummaryCard({
  label,
  value,
  detail,
}: {
  label: string;
  value: number;
  detail: string;
}) {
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

function TaskItem({ task }: { task: Task }) {
  return (
    <li>
      <article className="rounded-card border border-border bg-surface p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <h3 className="font-semibold text-foreground">{task.title}</h3>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              {task.description}
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <TaskBadge className={priorityClasses[task.priority]}>
              {task.priority} priority
            </TaskBadge>
            <TaskBadge className={statusClasses[task.status]}>
              {task.status}
            </TaskBadge>
          </div>
        </div>

        <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-4 text-sm">
          <div>
            <dt className="text-xs text-muted-foreground">Due date</dt>
            <dd className="mt-1 font-medium text-foreground">{task.dueDate}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Category</dt>
            <dd className="mt-1 font-medium text-foreground">{task.category}</dd>
          </div>
        </dl>
      </article>
    </li>
  );
}

export default function TasksPage() {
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

      <section
        aria-label="Task summary"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {summaryCards.map((card) => (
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
              <TaskItem key={task.title} task={task} />
            ))}
          </ul>
        ) : (
          <EmptyState
            icon="tasks"
            title="No tasks yet"
            description="When tasks are added to your workspace, they will show up here."
          />
        )}
      </section>
    </div>
  );
}
