import { Flame, Search, Wallet, Target, Bookmark } from "lucide-react";
import { userLogout } from "../../lib/api/UserApi";
import { useNavigate } from "react-router";
import { confirmAction, logoutSuccess } from "../../lib/alert";
import { useEffect, useState } from "react";
import { getPocketWords, type PocketWord } from "../../lib/api/pocketApi";

export default function Home() {
  const navigate = useNavigate();
  const [words, setWords] = useState<PocketWord[]>([]);

  useEffect(() => {
    let active = true;
    getPocketWords().then((items) => {
      if (active) setWords(items);
    });

    return () => {
      active = false;
    };
  }, []);

  async function handleLogout() {
    const confirmed = await confirmAction("Are you sure you want to logout?");
    if (!confirmed) return;

    try {
      await userLogout();
    } catch (error) {
      // JWT may already be expired, but local logout should still complete.
      console.error("Logout request failed:", error);
    } finally {
      await logoutSuccess();
      void navigate("/auth/login", { replace: true });
    }
  }
  return (
    <div>
      <div className="page-container space-y-7">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--primaryColor)]">
              Your learning space
            </p>
            <h1 className="mb-2">Good morning!</h1>
            <p className="text-slate-500">What word will you learn today?</p>
          </div>
          <button
            className="rounded-xl border border-[var(--border)] bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-rose-200 hover:text-rose-600"
            onClick={handleLogout}
          >
            logout
          </button>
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
              className="shrink-0 rounded-xl bg-[var(--primaryColor)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]"
            >
              Look up
            </a>
          </div>
        </div>

        {/* your pocket */}

        <div className="flex items-center rounded-2xl border border-[var(--border)] bg-white p-5 shadow-[var(--shadow)] sm:p-6">
          <div>
            <Wallet className="h-8 w-8 text-[var(--primaryColor)]" />
          </div>
          <div className="ml-5">
            <p className="text-sm font-medium text-slate-500">
              Words collected
            </p>
            <p className="mt-1 text-3xl font-bold leading-none text-[var(--text-h)]">
              {words.length}
            </p>
          </div>
        </div>

        {/* s */}
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-3 sm:gap-4">
          <div className="flex min-h-32 flex-col items-center justify-center rounded-2xl border border-[var(--border)] bg-white p-4 shadow-[var(--shadow)]">
            <Flame color="var(--primaryColor)" />
            <span>1</span>
            <p>day streak</p>
          </div>

          <div className="flex min-h-32 flex-col items-center justify-center rounded-2xl border border-[var(--border)] bg-white p-4 shadow-[var(--shadow)]">
            <Target color="var(--primaryColor)" />
            <span>1</span>
            <p>To Review</p>
          </div>

          <div className="flex min-h-32 flex-col items-center justify-center rounded-2xl border border-[var(--border)] bg-white p-4 shadow-[var(--shadow)]">
            <Bookmark color="var(--primaryColor)" />
            <span>1</span>
            <p>Saved</p>
          </div>
        </div>

        {/* pack */}
        <div>
          <div>
            <h2>Vocabulary pack</h2>
          </div>
        </div>

        {/* recents */}
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2>Recent words</h2>
            <a href="" className="text-[var(--primaryColor)]">
              See all
            </a>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-white shadow-[var(--shadow)]">
            <div className="flex min-h-40 items-center justify-center p-6 text-center text-slate-500">
              <h3>Look up a word to fill your pocket</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
