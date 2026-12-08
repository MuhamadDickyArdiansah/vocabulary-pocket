import Footer from "../../components/navigations/footer";
import LandingNavbar from "../../components/navigations/landingNavbar";

export default function LandingPage() {
  return (
    <div className="w-full">
      <LandingNavbar />

      <div className="w-full py-5">
        <div className="max-w-[1200px] mx-auto text-center">
          <div className="">
            <h1>Capture words as you read.</h1>
            <h1>Remember them forever.</h1>
          </div>
          <div>
            <p>
              A minimalist dictionary combined with an intelligent Pocket-style
              spaced repetition deck. Save unfamiliar words with a single click
              and master them through science-backed recall.
            </p>
          </div>
          <button className="w-28 shrink-0 rounded-2xl bg-blue-600 py-2 text-white">
            Masuk
          </button>
        </div>
      </div>

      <div className="w-full">
        <div className="page-container py-5 ">
          <h2 className="text-center m-3">About</h2>
          <div className="flex flex-2 gap-3">
            <div className="flex-1">
              <h3 className="font-bold text-3xl">
                Everything you need to expand your lexicon.
              </h3>
            </div>

            <div className="flex-1">
              <p>
                Standard dictionaries tell you what a word means. DixyPocket
                installs it directly into your active daily speaking and writing
                memory.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full">
        <div className="page-container">
          <div className="text-center max-w-2xl mx-auto">
            <h2>How Vocadixi turns reading into permanent mastery</h2>
            <p>
              No cumbersome flashcard creation. No tedious manual entry. Just
              seamless flow while you enjoy your favorite books and articles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="border p-4">
              <div className="flex justify-between items-center">
                <span className="w-10 h-10 bg-slate-100 rounded-2xl flex justify-center items-center">
                  1
                </span>
                <span>LOOKUP</span>
              </div>

              <div>
                <span className="font-bold">Discover & Look Up</span>
                <p>
                  Double tap any word or trigger the global shortcut ⌘D to
                  inspect definitions, nuances, and IPA phonetics instantly.
                </p>
              </div>
            </div>

            <div className="border p-4">
              <div className="flex justify-between items-center">
                <span className="w-10 h-10 bg-slate-100 rounded-2xl flex justify-center items-center">
                  1
                </span>
                <span>LOOKUP</span>
              </div>

              <div>
                <span className="font-bold">Discover & Look Up</span>
                <p>
                  Double tap any word or trigger the global shortcut ⌘D to
                  inspect definitions, nuances, and IPA phonetics instantly.
                </p>
              </div>
            </div>

            <div className="border p-4">
              <div className="flex justify-between items-center">
                <span className="w-10 h-10 bg-slate-100 rounded-2xl flex justify-center items-center">
                  1
                </span>
                <span>LOOKUP</span>
              </div>

              <div>
                <span className="font-bold">Discover & Look Up</span>
                <p>
                  Double tap any word or trigger the global shortcut ⌘D to
                  inspect definitions, nuances, and IPA phonetics instantly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
