import { useEffect, useRef, useState, type FormEvent } from "react";
import { Search, Volume2 } from "lucide-react";
import {
  getDictionary,
  type DictionaryResult,
} from "../../lib/api/dictionaryApi";
import { savePocketWord } from "../../lib/api/pocketApi";

export default function Dictionary() {
  const [word, setWord] = useState("");
  const [data, setData] = useState<DictionaryResult | null>(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [saveError, setSaveError] = useState("");
  const activeRequest = useRef<AbortController | null>(null);

  useEffect(
    () => () => {
      activeRequest.current?.abort();
    },
    [],
  );

  async function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = word.trim();
    if (!query) {
      setError("Type a word to look up.");
      setData(null);
      return;
    }

    activeRequest.current?.abort();
    const controller = new AbortController();
    activeRequest.current = controller;
    setIsLoading(true);
    setError("");
    setSaveError("");
    setIsSaved(false);
    setData(null);

    try {
      const dictionaryEntry = await getDictionary(query, controller.signal);
      if (!controller.signal.aborted) setData(dictionaryEntry);
    } catch (requestError) {
      if (controller.signal.aborted) return;
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Could not look up this word.",
      );
    } finally {
      if (!controller.signal.aborted) setIsLoading(false);
    }
  }

  async function handleSave() {
    if (!data || isSaving || isSaved) return;
    setIsSaving(true);
    setSaveError("");
    try {
      await savePocketWord(data);
      setIsSaved(true);
    } catch (saveRequestError) {
      setSaveError(saveRequestError instanceof Error ? saveRequestError.message : "Could not save this word.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div className="page-container space-y-6">
      <header>
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--primaryColor)]">
          Word discovery
        </p>
        <h1>Dictionary</h1>
        <p className="mt-2 text-slate-500">
          Look up an English word to see its meaning and Indonesian translation.
        </p>
      </header>

      <form
        onSubmit={handleSearch}
        className="flex w-full items-center gap-2 rounded-2xl border border-[var(--border)] bg-white p-2 shadow-[var(--shadow)]"
      >
        <Search
          aria-hidden="true"
          className="ml-3 h-5 w-5 shrink-0 text-slate-400"
        />
        <input
          className="h-11 min-w-0 flex-1 bg-transparent px-1 outline-none placeholder:text-slate-400"
          type="search"
          autoComplete="off"
          placeholder="Type an English word..."
          value={word}
          onChange={(event) => setWord(event.target.value)}
          aria-label="English word to look up"
        />
        <button
          className="min-h-11 shrink-0 rounded-xl bg-[var(--primaryColor)] px-5 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)] disabled:cursor-wait disabled:opacity-60 cursor-pointer"
          type="submit"
          disabled={isLoading}
        >
          {isLoading ? "Searching..." : "Look up"}
        </button>
      </form>

      {error && (
        <p
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
        >
          {error}
        </p>
      )}

      <section
        aria-live="polite"
        className="min-h-48 rounded-2xl border border-[var(--border)] bg-white p-6 shadow-[var(--shadow)] sm:p-8"
      >
        {isLoading && (
          <p className="text-slate-500">
            Looking up the word and translation...
          </p>
        )}

        {!isLoading && !data && !error && (
          <div className="flex min-h-32 flex-col justify-center">
            <h2 className="text-lg">Your word will appear here</h2>
            <p className="mt-2 text-sm text-slate-500">
              Search for a word to see its definition, pronunciation, examples,
              and translation.
            </p>
          </div>
        )}

        {!isLoading && data && (
          <div className="space-y-7">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-3xl">{data.word}</h2>
                {data.audio && (
                  <button
                    type="button"
                    onClick={() => {
                      void new Audio(data.audio!)
                        .play()
                        .catch(() => setError("Audio could not be played."));
                    }}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--secondaryColor)] text-[var(--primaryColor)] hover:bg-emerald-100"
                    aria-label={`Play pronunciation of ${data.word}`}
                  >
                    <Volume2 className="h-5 w-5" />
                  </button>
                )}
              </div>
              {data.phonetic && (
                <p className="mt-1 text-sm text-slate-500">{data.phonetic}</p>
              )}
            </div>

            <div className="rounded-xl bg-emerald-50/70 p-4">
              <h3 className="text-sm font-semibold text-slate-700">
                Indonesian translation
              </h3>
              <p className="mt-1 text-lg font-medium text-[var(--primaryColor)]">
                {data.translation ?? "Translation is currently unavailable."}
              </p>
            </div>

            <div>
              <h3 className="mb-3">Definitions</h3>
              {data.definitions.length > 0 ? (
                <ol className="space-y-4">
                  {data.definitions.map((item, index) => (
                    <li
                      key={`${item.partOfSpeech}-${index}`}
                      className="border-l-2 border-emerald-200 pl-4"
                    >
                      {item.partOfSpeech && (
                        <span className="mb-1 block text-xs font-semibold italic text-slate-500">
                          {item.partOfSpeech}
                        </span>
                      )}
                      <p className="text-slate-700">{item.definition}</p>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="text-sm text-slate-500">
                  No definitions were provided for this entry.
                </p>
              )}
            </div>

            {data.examples.length > 0 && (
              <div>
                <h3 className="mb-3">Examples</h3>
                <ul className="list-inside list-disc space-y-2 text-slate-600">
                  {data.examples.map((item, index) => (
                    <li key={`${item.partOfSpeech}-${index}`}>
                      {item.example}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {data.synonyms.length > 0 && (
              <div>
                <h3 className="mb-3">Synonyms</h3>
                <div className="flex flex-wrap gap-2">
                  {data.synonyms.slice(0, 8).map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}
            <div>
              <button
                type="button"
                disabled={isSaving || isSaved}
                onClick={handleSave}
                className="min-h-11 shrink-0 rounded-xl bg-[var(--primaryColor)] px-5 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSaved ? "Saved to Pocket" : isSaving ? "Saving..." : "Save to Pocket"}
              </button>
              {saveError && <p role="alert" className="mt-2 text-sm text-rose-600">{saveError}</p>}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
