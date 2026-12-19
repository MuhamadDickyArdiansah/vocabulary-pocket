import { useEffect, useMemo, useState } from "react";
import { Search, Trash2 } from "lucide-react";
import {
  deletePocketWord,
  getPocketWords,
  type PocketWord,
} from "../../lib/api/pocketApi";
import { alertSuccess, confirmAction } from "../../lib/alert";

export default function Saved() {
  const [words, setWords] = useState<PocketWord[]>([]);
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    void getPocketWords()
      .then((items) => {
        if (active) setWords(items);
      })
      .catch((requestError: unknown) => {
        if (active)
          setError(
            requestError instanceof Error
              ? requestError.message
              : "Could not load your Pocket.",
          );
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredWords = useMemo(() => {
    const search = query.trim().toLowerCase();
    if (!search) return words;
    return words.filter(
      (item) =>
        item.word.toLowerCase().includes(search) ||
        item.translation?.toLowerCase().includes(search) ||
        item.definitions.some((definition) =>
          definition.definition.toLowerCase().includes(search),
        ),
    );
  }, [query, words]);

  async function handleDelete(id: string) {
    setDeletingId(id);
    setError("");
    try {
      const isConfirmed = await confirmAction(
        "Are you sure to delete this word?",
      );
      if (!isConfirmed) return;

      await deletePocketWord(id);
      setWords((current) => current.filter((item) => item.id !== id));
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Could not remove this word.",
      );
    } finally {
      setDeletingId(null);
      await alertSuccess("Succes remove this word.");
    }
  }

  return (
    <div className="page-container">
      <header className="mb-6">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--primaryColor)]">
          Your collection
        </p>
        <div className="flex items-center gap-3">
          <h1>My Pocket</h1>
          <span className="rounded-full bg-[var(--secondaryColor)] px-3 py-1 text-sm font-semibold text-[var(--primaryColor)]">
            {words.length}
          </span>
        </div>
      </header>

      <label className="mb-6 flex items-center gap-2 rounded-2xl border border-[var(--border)] bg-white p-2 shadow-[var(--shadow)]">
        <Search
          aria-hidden="true"
          className="ml-3 h-5 w-5 shrink-0 text-slate-400"
        />
        <input
          className="h-11 min-w-0 flex-1 bg-transparent px-1 outline-none placeholder:text-slate-400"
          type="search"
          placeholder="Search saved words..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label="Search saved words"
        />
      </label>

      {error && (
        <p
          role="alert"
          className="mb-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
        >
          {error}
        </p>
      )}
      {isLoading && (
        <p className="text-slate-500">Loading your saved words...</p>
      )}

      {!isLoading && !error && words.length === 0 && (
        <div className="rounded-2xl border border-dashed border-[var(--border)] bg-white px-6 py-12 text-center">
          <h2 className="text-lg">Your Pocket is empty</h2>
          <p className="mt-2 text-sm text-slate-500">
            Look up a word in Dictionary, then save it here for later.
          </p>
        </div>
      )}

      {!isLoading && words.length > 0 && filteredWords.length === 0 && (
        <p className="rounded-2xl border border-[var(--border)] bg-white p-6 text-center text-slate-500">
          No saved words match “{query}”.
        </p>
      )}

      {!isLoading && filteredWords.length > 0 && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 ">
          {filteredWords.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-[var(--border)] bg-white p-5 shadow-[var(--shadow)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="break-words text-xl">{item.word}</h2>
                  {item.phonetic && (
                    <p className="mt-1 text-sm text-slate-500">
                      {item.phonetic}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => void handleDelete(item.id)}
                  disabled={deletingId === item.id}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 disabled:opacity-50"
                  aria-label={`Remove ${item.word} from Pocket`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-4 font-medium text-[var(--primaryColor)]">
                {item.translation ?? "Translation unavailable"}
              </p>
              {item.definitions[0] && (
                <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">
                  {item.definitions[0].definition}
                </p>
              )}
              <p className="mt-4 text-xs text-slate-400">
                Saved{" "}
                {new Intl.DateTimeFormat("en", { dateStyle: "medium" }).format(
                  new Date(item.createdAt),
                )}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
