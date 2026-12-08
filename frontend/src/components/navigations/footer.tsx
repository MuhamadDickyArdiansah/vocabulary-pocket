import { Link } from "react-router";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 text-slate-600">
      <div className="mx-auto max-w-300 px-4 py-12 sm:px-6">
        {/* Bagian Atas: Grid Kolom */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4 lg:grid-cols-5">
          {/* Kolom Brand (ambil 2 kolom di layar besar) */}
          <div className="lg:col-span-2">
            <Link to="/" className="text-xl font-bold text-slate-900">
              NamaBrand
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-500">
              Deskripsi singkat aplikasi atau layanan kamu dalam satu hingga dua
              kalimat yang jelas.
            </p>
          </div>

          {/* Kolom Produk */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Produk</h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link to="/fitur" className="hover:text-slate-900">
                  Fitur
                </Link>
              </li>
              <li>
                <Link to="/harga" className="hover:text-slate-900">
                  Harga
                </Link>
              </li>
              <li>
                <Link to="/panduan" className="hover:text-slate-900">
                  Panduan
                </Link>
              </li>
            </ul>
          </div>

          {/* Kolom Perusahaan */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Perusahaan</h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="hover:text-slate-900">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link to="/kontak" className="hover:text-slate-900">
                  Kontak
                </Link>
              </li>
            </ul>
          </div>

          {/* Kolom Legal */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900">Legal</h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link to="/privasi" className="hover:text-slate-900">
                  Kebijakan Privasi
                </Link>
              </li>
              <li>
                <Link to="/syarat" className="hover:text-slate-900">
                  Syarat & Ketentuan
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bagian Bawah: Copyright & Sosmed */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 text-sm text-slate-500 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} NamaBrand. Hak cipta dilindungi.
          </p>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-slate-900">
              Instagram
            </a>
            <a href="#" className="hover:text-slate-900">
              LinkedIn
            </a>
            <a href="#" className="hover:text-slate-900">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
