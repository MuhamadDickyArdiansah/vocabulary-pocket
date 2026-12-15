import { Calendar, UserCircle } from "lucide-react";
export default function Profile() {
  return (
    <div className="page-container space-y-6">
      <div>
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--primaryColor)]">Account</p>
        <h1>Profile</h1>
      </div>
      <div className="rounded-2xl border border-[var(--border)] bg-white p-6 shadow-[var(--shadow)] sm:p-8">
        <div className="md:flex gap-3 items-center">
          <div>
            <UserCircle className="h-16 w-16 text-[var(--primaryColor)]" />
          </div>
          <div>
            <h2>Muhamad Dicky</h2>
            <div className="flex items-center gap-2">
              <Calendar />
              <span>Joined December 2026</span>
            </div>
          </div>
        </div>
      </div>

      <h2>Learning insights</h2>
      <div className="min-h-40 rounded-2xl border border-[var(--border)] bg-white p-6 shadow-[var(--shadow)]"></div>
    </div>
  );
}
