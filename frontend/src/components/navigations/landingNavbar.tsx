import { Link } from "react-router";

export default function LandingNavbar() {
  return (
    <nav className="border-b border-[var(--border)] bg-white/90">
      <div className="page-container flex h-[68px] items-center justify-between">
        <Link to="/" className="text-xl font-bold tracking-tight text-[var(--text-h)]">Vocadixi<span className="text-[var(--primaryColor)]">.</span></Link>
        <div className="flex items-center gap-3 sm:gap-7">
          <a className="hidden text-sm font-medium text-slate-600 hover:text-[var(--text-h)] sm:inline" href="#about">About</a>
          <a className="hidden text-sm font-medium text-slate-600 hover:text-[var(--text-h)] sm:inline" href="#features">Features</a>
          <Link to="/auth/login" className="rounded-xl bg-[var(--primaryColor)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--primary-hover)] sm:px-5">Masuk</Link>
        </div>
      </div>
    </nav>
  );
}
