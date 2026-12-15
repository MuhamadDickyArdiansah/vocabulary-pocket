import { BookText, Bookmark, House, User } from "lucide-react";
import { Link, useLocation } from "react-router";

const navItems = [
  { label: "Home", to: "/home", icon: House },
  { label: "Dictionary", to: "/dictionary", icon: BookText },
  { label: "Saved", to: "/saved", icon: Bookmark },
  { label: "Profile", to: "/profile", icon: User },
];

export default function Navbar() {
  const { pathname } = useLocation();
  return (
    <header className="fixed inset-x-0 bottom-3 z-50 mx-auto w-[calc(100%-24px)] max-w-xl rounded-2xl border border-[var(--border)] bg-white/95 p-2 shadow-[var(--shadow)] backdrop-blur md:bottom-auto md:top-4 md:w-[calc(100%-48px)] md:max-w-[1120px] md:px-4">
      <nav aria-label="Main navigation" className="flex items-center justify-around md:justify-start md:gap-2">
        <Link to="/home" className="hidden items-center gap-2 px-4 text-lg font-bold text-[var(--text-h)] md:flex">
          Vocadixi <span className="h-2 w-2 rounded-full bg-[var(--primaryColor)]" />
        </Link>
        <div className="flex w-full items-center justify-around md:ml-auto md:w-auto md:justify-end">
          {navItems.map(({ label, to, icon: Icon }) => {
            const active = pathname === to;
            return (
              <Link
                key={to}
                to={to}
                aria-current={active ? "page" : undefined}
                className={`flex min-w-[64px] flex-col items-center gap-1 rounded-xl px-3 py-2 text-xs transition-colors md:min-w-0 md:flex-row md:gap-2 md:px-4 md:text-sm ${active ? "bg-[var(--secondaryColor)] font-semibold text-[var(--primaryColor)]" : "text-slate-600 hover:bg-slate-50 hover:text-[var(--text-h)]"}`}
              >
                <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} />
                <span>{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
