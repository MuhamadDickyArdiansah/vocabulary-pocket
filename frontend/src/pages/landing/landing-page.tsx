import { BookOpen, Bookmark, Brain } from "lucide-react";
import Footer from "../../components/navigations/footer";
import LandingNavbar from "../../components/navigations/landingNavbar";

const steps = [
  { number: "01", label: "LOOKUP", title: "Discover new words", text: "Find clear definitions, pronunciation, and examples while you read.", icon: BookOpen },
  { number: "02", label: "SAVE", title: "Build your pocket", text: "Keep useful words together in your personal vocabulary collection.", icon: Bookmark },
  { number: "03", label: "REVIEW", title: "Remember over time", text: "Return to saved words regularly and strengthen your vocabulary through recall.", icon: Brain },
];

export default function LandingPage() {
  return (
    <div className="w-full">
      <LandingNavbar />
      <main>
        <section className="overflow-hidden bg-gradient-to-b from-emerald-50/80 to-[var(--bg)] py-16 sm:py-24">
          <div className="page-container mx-auto max-w-4xl text-center">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.16em] text-[var(--primaryColor)]">A calmer way to grow your vocabulary</p>
            <h1>Capture words as you read.<br /><span className="text-[var(--primaryColor)]">Remember them forever.</span></h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">Look up unfamiliar words, save the ones that matter, and build a personal vocabulary you can return to every day.</p>
            <a href="/auth/register" className="mt-8 inline-flex min-h-12 items-center justify-center rounded-xl bg-[var(--primaryColor)] px-7 font-semibold text-white transition hover:bg-[var(--primary-hover)]">Mulai belajar</a>
          </div>
        </section>

        <section id="about" className="page-container py-14 sm:py-20">
          <p className="mb-3 text-center text-sm font-semibold uppercase tracking-[0.14em] text-[var(--primaryColor)]">About Vocadixi</p>
          <div className="grid gap-6 md:grid-cols-2 md:items-center">
            <h2 className="max-w-lg text-3xl font-bold sm:text-4xl">Everything you need to expand your lexicon.</h2>
            <p className="text-base leading-7 text-slate-600">A personal dictionary for words you discover in books, articles, and everyday life. Save their meanings and revisit them when you are ready to practice.</p>
          </div>
        </section>

        <section id="features" className="page-container pb-16 sm:pb-24">
          <div className="mx-auto mb-10 max-w-2xl space-y-3 text-center">
            <h2>From first lookup to lasting recall</h2>
            <p className="text-slate-600">A simple routine helps turn new words into words you know.</p>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {steps.map(({ number, label, title, text, icon: Icon }) => (
              <article key={number} className="rounded-2xl border border-[var(--border)] bg-white p-6 shadow-[var(--shadow)]">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--secondaryColor)] text-sm font-semibold text-[var(--primaryColor)]">{number}</span>
                  <Icon className="h-5 w-5 text-[var(--primaryColor)]" strokeWidth={1.8} />
                  <span className="text-xs font-semibold tracking-widest text-slate-400">{label}</span>
                </div>
                <h3 className="mt-6">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
