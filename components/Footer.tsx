const LAST_UPDATED = "december 2026";

export default function Footer() {
  return (
    <footer className="w-full">
      <div className="mx-auto flex max-w-6xl flex-col gap-1 border-t border-neutral-300/70 px-6 py-6 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 jasmine liu</p>
        <p>made with love</p>
        <p>last updated {LAST_UPDATED}</p>
      </div>
    </footer>
  );
}
