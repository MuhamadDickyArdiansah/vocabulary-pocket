import { Plus, Search } from "lucide-react";

export default function Dictionary() {
  return (
    <div className="page-container space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-col ">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--primaryColor)]">Word discovery</p>
          <h1>Dictionary</h1>
        </div>
        <button aria-label="Add word" className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--primaryColor)] text-white shadow-sm"><Plus /></button>
      </div>

      <div>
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

      <div className="min-h-56 rounded-2xl border border-[var(--border)] bg-white p-6 shadow-[var(--shadow)] sm:p-8">
        <div className="flex min-h-40 flex-col items-start justify-center gap-4">
          <p className="text-sm text-slate-500">Search for a word to see its meaning, pronunciation, and examples.</p>
          <div>
            <button className="rounded-xl bg-[var(--primaryColor)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]">
              Save to Pocket
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
