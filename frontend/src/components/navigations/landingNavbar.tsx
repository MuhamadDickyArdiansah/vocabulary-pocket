export default function LandingNavbar() {
  return (
    <>
      <nav className="w-full bg-slate-100">
        <div className="max-w-[1200px] mx-auto flex h-14 justify-between items-center">
          <div className="flex items-center">
            <h3>Vocadixi</h3>
          </div>
          <div className="flex gap-2">
            <ul className="flex gap-2  justify-center items-center">
              <li>
                <a href="">About</a>
              </li>
              <li>
                <a href="">Features</a>
              </li>
              <li>
                <a href="">Contact</a>
              </li>
            </ul>
            <div className="">
              <a
                href="/auth/login"
                className="w-28 shrink-0 rounded-lg bg-blue-600 py-2 text-white"
              >
                Masuk
              </a>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
