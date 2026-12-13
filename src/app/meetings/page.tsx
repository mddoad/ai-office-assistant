import { EmptyState } from "@/components/async-state";

type MeetingStatus = "Upcoming" | "Completed";
type MeetingType = "Online" | "In-person";

type Meeting = {
  title: string;
  date: string;
  startTime: string;
  endTime: string;
  type: MeetingType;
  location: string;
  status: MeetingStatus;
  participants: string[];
};

const meetings: Meeting[] = [
  {
    title: "Product Roadmap Review",
    date: "Dec 14, 2026",
    startTime: "9:30 AM",
    endTime: "10:15 AM",
    type: "Online",
    location: "Google Meet",
    status: "Upcoming",
    participants: ["Maya Patel", "Jordan Lee"],
  },
  {
    title: "Weekly Operations Sync",
    date: "Dec 15, 2026",
    startTime: "2:00 PM",
    endTime: "2:45 PM",
    type: "In-person",
    location: "Conference Room A",
    status: "Upcoming",
    participants: ["Casey Chen", "Morgan Reed"],
  },
  {
    title: "Client Onboarding Kickoff",
    date: "Dec 16, 2026",
    startTime: "11:00 AM",
    endTime: "11:30 AM",
    type: "Online",
    location: "Microsoft Teams",
    status: "Upcoming",
    participants: ["Aisha Rahman", "Taylor Brooks"],
  },
  {
    title: "Q4 Budget Review",
    date: "Dec 10, 2026",
    startTime: "3:00 PM",
    endTime: "4:00 PM",
    type: "In-person",
    location: "Conference Room B",
    status: "Completed",
    participants: ["Finance Team"],
  },
];

const statusClasses: Record<MeetingStatus, string> = {
  Upcoming: "bg-primary/10 text-primary",
  Completed: "bg-emerald-50 text-emerald-700",
};

const summaryCards = [
  {
    label: "Total Meetings",
    value: meetings.length,
    detail: "Across your schedule",
  },
  {
    label: "Upcoming Meetings",
    value: meetings.filter((meeting) => meeting.status === "Upcoming").length,
    detail: "Scheduled ahead",
  },
  {
    label: "Completed Meetings",
    value: meetings.filter((meeting) => meeting.status === "Completed").length,
    detail: "Finished recently",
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

function MeetingStatusBadge({ status }: { status: MeetingStatus }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-2 rounded-full px-2.5 py-1 text-xs font-medium ${statusClasses[status]}`}
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full bg-current"
      />
      {status}
    </span>
  );
}

function MeetingCard({ meeting }: { meeting: Meeting }) {
  const placeLabel = meeting.type === "Online" ? "Platform" : "Location";

  return (
    <li>
      <article className="rounded-card border border-border bg-surface p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <h3 className="font-semibold text-foreground">{meeting.title}</h3>
            <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted-foreground">
              <span>{meeting.date}</span>
              <span aria-hidden="true">|</span>
              <span>
                {meeting.startTime} - {meeting.endTime}
              </span>
            </p>
          </div>
          <MeetingStatusBadge status={meeting.status} />
        </div>

        <dl className="mt-5 grid gap-4 border-t border-border pt-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <dt className="text-xs text-muted-foreground">Meeting type</dt>
            <dd className="mt-1 text-sm font-medium text-foreground">
              {meeting.type}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">{placeLabel}</dt>
            <dd className="mt-1 text-sm font-medium text-foreground">
              {meeting.location}
            </dd>
          </div>
          <div className="sm:col-span-2 lg:col-span-1">
            <dt className="text-xs text-muted-foreground">Participants</dt>
            <dd className="mt-1 text-sm font-medium text-foreground">
              {meeting.participants.join(", ")}
            </dd>
          </div>
        </dl>
      </article>
    </li>
  );
}

function MeetingSection({
  title,
  headingId,
  meetings,
}: {
  title: string;
  headingId: string;
  meetings: Meeting[];
}) {
  return (
    <section aria-labelledby={headingId}>
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 id={headingId} className="text-lg font-semibold text-foreground">
          {title}
        </h2>
        <p className="text-sm text-muted-foreground">
          {meetings.length} {meetings.length === 1 ? "meeting" : "meetings"}
        </p>
      </div>
      {meetings.length > 0 ? (
        <ul className="grid gap-4 xl:grid-cols-2">
          {meetings.map((meeting) => (
            <MeetingCard key={meeting.title} meeting={meeting} />
          ))}
        </ul>
      ) : (
        <EmptyState
          icon="calendar"
          title={title === "Upcoming Meetings" ? "No upcoming meetings" : "No completed meetings"}
          description={
            title === "Upcoming Meetings"
              ? "Newly scheduled meetings will appear here."
              : "Completed meetings will appear here after they take place."
          }
        />
      )}
    </section>
  );
}

function FilterControl({
  id,
  label,
  defaultValue,
  options,
}: {
  id: string;
  label: string;
  defaultValue: string;
  options: string[];
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-xs font-medium text-muted-foreground"
      >
        {label}
      </label>
      <select
        id={id}
        disabled
        defaultValue={defaultValue}
        className="h-11 w-full rounded-control border border-border bg-surface px-3 text-sm text-foreground disabled:cursor-default disabled:opacity-100"
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </div>
  );
}

export default function MeetingsPage() {
  const upcomingMeetings = meetings.filter(
    (meeting) => meeting.status === "Upcoming",
  );
  const completedMeetings = meetings.filter(
    (meeting) => meeting.status === "Completed",
  );

  return (
    <div className="flex flex-1 flex-col gap-8 bg-background px-5 py-8 sm:px-8 lg:px-10">
      <header>
        <p className="text-sm font-semibold text-primary">SCHEDULE</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
          Meetings
        </h1>
        <p className="mt-2 text-sm text-muted-foreground sm:text-base">
          Manage your schedule and upcoming meetings.
        </p>
      </header>

      <section
        aria-label="Meeting summary"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
      >
        {summaryCards.map((card) => (
          <SummaryCard key={card.label} {...card} />
        ))}
      </section>

      <section
        aria-label="Search and filter meetings"
        className="grid gap-3 rounded-card border border-border bg-surface p-4 shadow-sm md:grid-cols-[minmax(0,1fr)_180px_180px] md:items-end"
      >
        <div className="min-w-0">
          <label
            htmlFor="meeting-search"
            className="mb-1.5 block text-xs font-medium text-muted-foreground"
          >
            Search
          </label>
          <input
            id="meeting-search"
            type="search"
            readOnly
            placeholder="Search meetings..."
            aria-label="Search meetings (preview only)"
            className="h-11 w-full rounded-control border border-border bg-surface px-3 text-sm text-foreground placeholder:text-muted-foreground"
          />
        </div>
        <FilterControl
          id="meeting-status-filter"
          label="Status"
          defaultValue="All statuses"
          options={["All statuses", "Upcoming", "Completed"]}
        />
        <FilterControl
          id="meeting-type-filter"
          label="Meeting type"
          defaultValue="All types"
          options={["All types", "Online", "In-person"]}
        />
      </section>

      <MeetingSection
        title="Upcoming Meetings"
        headingId="upcoming-meetings-heading"
        meetings={upcomingMeetings}
      />
      <MeetingSection
        title="Recently Completed"
        headingId="completed-meetings-heading"
        meetings={completedMeetings}
      />
    </div>
  );
}
