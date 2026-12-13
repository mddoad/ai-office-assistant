import type { ReactNode } from "react";
import Link from "next/link";
import { signOut } from "@/app/actions/auth";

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
          className="w-full shrink-0 border-b border-border bg-surface px-5 py-4 md:min-h-screen md:w-60 md:border-b-0 md:border-r md:px-6 md:py-7"
        >
          <div>
            <p className="text-sm font-semibold tracking-tight text-foreground">
              AI Office Assistant
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Personal workspace
            </p>
          </div>
          <nav aria-label="Main navigation" className="mt-4 md:mt-10">
            <p className="mb-3 hidden text-xs font-semibold uppercase tracking-wide text-muted-foreground md:block">
              Navigation
            </p>
            <ul className="flex gap-2 overflow-x-auto pb-1 md:flex-col md:overflow-visible">
              {[
                { href: "/", label: "Dashboard" },
                { href: "/chat", label: "AI Assistant" },
                { href: "/tasks", label: "Tasks" },
                { href: "/meetings", label: "Meetings" },
                { href: "/documents", label: "Documents" },
              ].map((item) => (
                <li key={item.href} className="shrink-0">
                  <Link
                    href={item.href}
                    className="block rounded-control px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="shrink-0">
                <form action={signOut}>
                  <button
                    type="submit"
                    className="block w-full rounded-control px-3 py-2 text-left text-sm text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
                  >
                    Sign out
                  </button>
                </form>
              </li>
            </ul>
          </nav>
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
