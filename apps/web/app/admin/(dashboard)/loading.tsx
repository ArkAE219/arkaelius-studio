export default function AdminLoading() {
  return (
    <main
      className="flex min-h-screen items-center justify-center bg-background px-6"
      aria-busy="true"
      aria-label="Loading Studio Admin"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-border-strong border-t-accent" />
        <p className="font-mono text-xs tracking-[0.2em] text-muted uppercase">
          Loading Admin Console
        </p>
      </div>
    </main>
  );
}
