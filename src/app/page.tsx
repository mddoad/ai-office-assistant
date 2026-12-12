export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center bg-background px-6 py-16">
      <section
        aria-labelledby="page-title"
        className="w-full max-w-3xl rounded-card border border-border bg-surface p-8 shadow-sm sm:p-12"
      >
        <span className="mb-6 inline-flex rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
          Personal prototype
        </span>
        <h1
          id="page-title"
          className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
        >
          AI Office Assistant
        </h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
          Your workspace for smarter office management.
        </p>
      </section>
    </main>
  );
}
