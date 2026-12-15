import { Search } from "lucide-react";

export default function Saved() {
  return (
    <div className="page-container">
      <div className="mb-6 flex items-end gap-3">
        <div><p className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--primaryColor)]">Your collection</p><h1>My Pocket</h1></div>
        <span className="mb-1 rounded-full bg-[var(--secondaryColor)] px-3 py-1 text-sm font-semibold text-[var(--primaryColor)]">
          40
        </span>
      </div>

      <div className="mb-6">
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-white p-2 shadow-[var(--shadow)]">
          <div className="flex flex-1 min-w-0 items-center gap-2">
            <Search className="ml-3 h-5 w-5 shrink-0 text-slate-400" />
            <input
              className="h-11 flex-1 bg-transparent px-1 outline-none placeholder:text-slate-400"
              type="text"
              placeholder="Type a word..."
            />
          </div>

          <a
            href=""
            className="shrink-0 rounded-xl bg-[var(--primaryColor)] px-5 py-2.5 text-sm font-semibold text-white"
          >
            Look up
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="min-h-36 rounded-2xl border border-[var(--border)] bg-white p-5 shadow-[var(--shadow)] transition hover:-translate-y-0.5 hover:shadow-lg"
          >
            <div>
              <p>Your Word</p>
              <h2 className="font-bold">Scream</h2>
              <p>Berteriak</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
