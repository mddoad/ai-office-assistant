import type { ReactNode } from "react";
import { EmptyState } from "@/components/async-state";

type TaskStatus = "In progress" | "Pending" | "Completed";

const summaryCards = [
  { label: "Total Tasks", value: "24", detail: "Across your workspace" },
  { label: "Pending Tasks", value: "6", detail: "Ready for your attention" },
  {
    label: "Upcoming Meetings",
    value: "3",
    detail: "Next meeting at 10:30 AM",
  },
  { label: "Total Documents", value: "42", detail: "12 added this month" },
];

const tasks: { title: string; due: string; status: TaskStatus }[] = [
  {
    title: "Review Q4 budget proposal",
    due: "Due today",
    status: "In progress",
  },
  {
    title: "Prepare client presentation",
    due: "Due today",
    status: "Pending",
  },
  {
    title: "Send onboarding documents",
    due: "Completed yesterday",
    status: "Completed",
  },
  {
    title: "Approve vendor contract",
    due: "Due Dec 16",
    status: "Pending",
  },
];

const meetings = [
  {
    title: "Product roadmap review",
    time: "Today, 10:30 AM",
    location: "Video call",
  },
  {
    title: "Weekly team sync",
    time: "Today, 2:00 PM",
    location: "Conference room A",
  },
  {
    title: "Client onboarding call",
    time: "Monday, 11:00 AM",
    location: "Video call",
  },
];

const activities = [
  {
    action: "Completed",
    item: "Review onboarding checklist",
    time: "Today, 9:42 AM",
  },
  {
    action: "Added",
    item: "Q4 planning notes.docx",
    time: "Yesterday, 4:18 PM",
  },
  {
    action: "Updated",
    item: "Client onboarding",
    time: "Yesterday, 2:06 PM",
  },
];

const taskStatusClasses: Record<TaskStatus, string> = {
  "In progress": "bg-primary/10 text-primary",
  Pending: "bg-background text-muted-foreground ring-1 ring-inset ring-border",
  Completed: "bg-emerald-50 text-emerald-700",
};

function SummaryCard({
  label,
  value,
  detail,
}: {
  label: string;
  value: string;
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

function DashboardPanel({
  title,
  headingId,
  className = "",
  children,
}: {
  title: string;
  headingId: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={headingId}
      className={`min-w-0 rounded-card border border-border bg-surface p-5 shadow-sm sm:p-6 ${className}`}
    >
      <h2
        id={headingId}
        className="text-base font-semibold text-foreground"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

function TaskStatusBadge({ status }: { status: TaskStatus }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-2 rounded-full px-2.5 py-1 text-xs font-medium ${taskStatusClasses[status]}`}
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full bg-current"
      />
      {status}
    </span>
  );
}

export default function Home() {
  return (
    <div className="flex flex-1 flex-col gap-8 bg-background px-5 py-8 sm:px-8 lg:px-10">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-primary">DASHBOARD</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
            Welcome back
          </h1>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Here&apos;s what&apos;s happening across your office today.
          </p>
        </div>
        <span className="w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
          Sample data
        </span>
      </header>

      <section
        aria-label="Workspace summary"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {summaryCards.map((card) => (
          <SummaryCard key={card.label} {...card} />
        ))}
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <DashboardPanel title="Recent Tasks" headingId="recent-tasks-heading">
          {tasks.length > 0 ? (
            <ul className="mt-5 divide-y divide-border">
              {tasks.map((task) => (
                <li
                  key={task.title}
                  className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="font-medium text-foreground">{task.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {task.due}
                    </p>
                  </div>
                  <TaskStatusBadge status={task.status} />
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState
              icon="tasks"
              title="No recent tasks"
              description="Tasks will appear here when they are added to your workspace."
              className="mt-5"
            />
          )}
        </DashboardPanel>

        <DashboardPanel
          title="Upcoming Meetings"
          headingId="upcoming-meetings-heading"
        >
          {meetings.length > 0 ? (
            <ul className="mt-5 divide-y divide-border">
              {meetings.map((meeting) => (
                <li key={meeting.title} className="py-4 first:pt-0 last:pb-0">
                  <p className="font-medium text-foreground">{meeting.title}</p>
                  <p className="mt-1 text-sm text-primary">{meeting.time}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {meeting.location}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState
              icon="calendar"
              title="No upcoming meetings"
              description="Your upcoming meetings will appear here once they are scheduled."
              className="mt-5"
            />
          )}
        </DashboardPanel>

        <DashboardPanel
          title="Recent Activity"
          headingId="recent-activity-heading"
          className="lg:col-span-2"
        >
          {activities.length > 0 ? (
            <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {activities.map((activity) => (
                <li
                  key={`${activity.action}-${activity.item}`}
                  className="flex gap-3"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary"
                  />
                  <div className="min-w-0">
                    <p className="text-sm text-foreground">
                      <span className="font-medium">{activity.action}</span>{" "}
                      {activity.item}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {activity.time}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState
              icon="activity"
              title="No recent activity"
              description="Workspace activity will appear here as work gets done."
              className="mt-5"
            />
          )}
        </DashboardPanel>
      </div>
    </div>
  );
}
