import type { ReactNode } from "react";

type EmptyStateIcon = "tasks" | "calendar" | "activity" | "chat" | "documents";

const emptyStateIcons: Record<EmptyStateIcon, ReactNode> = {
  tasks: (
    <path
      d="M8 6h12M8 12h12M8 18h12M3.5 6h.01M3.5 12h.01M3.5 18h.01"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.8"
    />
  ),
  calendar: (
    <>
      <path
        d="M7 3v3m10-3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
      <path d="M8 13h3v3H8z" fill="currentColor" />
    </>
  ),
  activity: (
    <path
      d="M3 12h4l3-8 4 16 3-8h4"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
    />
  ),
  chat: (
    <path
      d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-6.5A7.5 7.5 0 1 1 20 11.5Z"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
    />
  ),
  documents: (
    <path
      d="M7 3h7l5 5v13H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm7 0v5h5M9 13h6m-6 4h6"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
    />
  ),
};

export function LoadingState() {
  return (
    <div className="flex flex-1 items-center justify-center bg-background px-5 py-12">
      <div
        role="status"
        aria-live="polite"
        className="flex items-center gap-3 rounded-card border border-border bg-surface px-5 py-4 shadow-sm"
      >
        <span
          aria-hidden="true"
          className="h-5 w-5 animate-spin rounded-full border-2 border-primary/20 border-t-primary motion-reduce:animate-none"
        />
        <span className="text-sm font-medium text-foreground">
          Loading workspace...
        </span>
      </div>
    </div>
  );
}

export function EmptyState({
  icon,
  title,
  description,
  className = "",
}: {
  icon: EmptyStateIcon;
  title: string;
  description: string;
  className?: string;
}) {
  return (
    <div
      role="status"
      className={`flex flex-col items-center justify-center rounded-card border border-dashed border-border bg-background px-5 py-8 text-center ${className}`}
    >
      <span
        aria-hidden="true"
        className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="h-5 w-5"
          aria-hidden="true"
        >
          {emptyStateIcons[icon]}
        </svg>
      </span>
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      <p className="mt-1 max-w-md text-sm leading-5 text-muted-foreground">
        {description}
      </p>
    </div>
  );
}

export function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="flex flex-1 items-center justify-center bg-background px-5 py-12">
      <section
        role="alert"
        className="w-full max-w-md rounded-card border border-border bg-surface p-6 text-center shadow-sm sm:p-8"
      >
        <span
          aria-hidden="true"
          className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-rose-50 text-rose-700"
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
            <path
              d="M12 8v5m0 3h.01M10.3 4.9 2.8 18a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3l-7.5-13.1a2 2 0 0 0-3.4 0Z"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.7"
            />
          </svg>
        </span>
        <h1 className="mt-4 text-lg font-semibold text-foreground">
          This page could not be displayed
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Something went wrong while loading this page. Please try again.
        </p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 min-h-11 rounded-control bg-primary px-4 text-sm font-medium text-white transition-colors hover:bg-primary/90 focus-visible:outline-offset-2"
        >
          Try again
        </button>
      </section>
    </div>
  );
}
