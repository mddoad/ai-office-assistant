import type { ReactNode } from "react";

type AppShellProps = {
  children: ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-control focus:bg-surface focus:px-4 focus:py-2 focus:text-primary focus:shadow-md"
      >
        Skip to main content
      </a>
      <div className="flex min-h-screen flex-col bg-background text-foreground md:flex-row">
        <aside
          aria-label="Application sidebar"
          className="flex w-full shrink-0 items-center justify-between border-b border-border bg-surface px-5 py-4 md:min-h-screen md:w-60 md:flex-col md:items-stretch md:justify-start md:border-b-0 md:border-r md:px-6 md:py-7"
        >
          <div>
            <p className="text-sm font-semibold tracking-tight text-foreground">
              AI Office Assistant
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Personal workspace
            </p>
          </div>
          <p className="text-xs text-muted-foreground md:hidden">
            Navigation coming soon
          </p>
          <div className="mt-10 hidden md:block">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Navigation
            </p>
            <p className="mt-3 rounded-control bg-background px-3 py-2 text-sm text-muted-foreground">
              Navigation coming soon
            </p>
          </div>
        </aside>
        <div className="flex min-w-0 flex-1 flex-col">
          <header
            aria-label="Workspace header"
            className="flex min-h-16 items-center justify-between gap-4 border-b border-border bg-surface px-5 py-3 sm:px-8"
          >
            <p className="text-sm font-semibold text-foreground">Workspace</p>
            <div className="rounded-control border border-border bg-surface px-3 py-2 text-sm text-muted-foreground">
              Profile
            </div>
          </header>
          <main id="main-content" className="flex flex-1 flex-col">
            {children}
          </main>
        </div>
      </div>
    </>
  );
}
