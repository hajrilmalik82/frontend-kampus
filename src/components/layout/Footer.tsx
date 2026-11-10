import { User, Mail } from 'lucide-react'

export const Footer = () => {
  return (
    <footer className="relative bg-[#1c191f] text-slate-300 border-t-4 border-[#6c3b5d]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-20 items-start">
          {/* Kolom Kiri: Informasi SIAKAD */}
          <div className="space-y-4 max-w-lg">
            <h3 className="text-base sm:text-lg font-bold uppercase tracking-wider text-white">
              SIAKAD AKADEMIK KAMPUS
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Sistem Informasi Akademik Terintegrasi yang dibangun menggunakan teknologi modern Odoo. Mendukung pengelolaan penuh Penerimaan Mahasiswa Baru, Portal Akademik, dan Manajemen Pegawai.
            </p>
          </div>

          {/* Kolom Kanan: Dikembangkan Oleh (Kontak & Portofolio Hajril Malik) */}
          <div className="space-y-4 md:pl-10">
            <h3 className="text-base sm:text-lg font-bold uppercase tracking-wider text-white">
              DIKEMBANGKAN OLEH
            </h3>
            <ul className="space-y-3 text-sm">
              {/* Nama Pengembang */}
              <li className="flex items-center gap-3">
                <span className="w-5 h-5 flex items-center justify-center text-[#c084fc]">
                  <User className="w-4 h-4" />
                </span>
                <span className="font-semibold text-white">Hajril Malik</span>
              </li>

              {/* Email */}
              <li className="flex items-center gap-3">
                <span className="w-5 h-5 flex items-center justify-center text-amber-400">
                  <Mail className="w-4 h-4" />
                </span>
                <a
                  href="mailto:hajrilmalik82@gmail.com"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  hajrilmalik82@gmail.com
                </a>
              </li>

              {/* WhatsApp */}
              <li className="flex items-center gap-3">
                <span className="w-5 h-5 flex items-center justify-center text-emerald-400">
                  <svg
                    className="w-4 h-4 fill-current"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M17.472 14.382c-.301-.15-1.78-.878-2.056-.978-.276-.1-.477-.15-.678.15-.201.3-.778.978-.954 1.179-.176.2-.351.226-.652.075-.301-.15-1.272-.469-2.423-1.496-.895-.798-1.5-1.784-1.676-2.085-.176-.301-.019-.464.132-.614.135-.135.301-.351.452-.527.15-.176.201-.301.301-.502.101-.2.05-.376-.025-.527-.075-.15-.678-1.634-.929-2.238-.244-.588-.493-.508-.678-.518-.176-.009-.376-.011-.577-.011s-.527.075-.803.376c-.276.301-1.054 1.03-1.054 2.511s1.079 2.912 1.23 3.113c.15.201 2.123 3.242 5.143 4.547.718.311 1.279.497 1.716.636.721.229 1.377.197 1.895.12.578-.087 1.78-.727 2.03-1.429.25-.702.25-1.304.175-1.429-.075-.125-.276-.201-.577-.351zM12.04 21.78c-1.748 0-3.461-.469-4.965-1.357l-.356-.211-3.69 1.157 1.19-3.565-.232-.369a9.923 9.923 0 0 1-1.523-5.352c0-5.503 4.477-9.98 9.98-9.98 2.666 0 5.172 1.038 7.057 2.923a9.922 9.922 0 0 1 2.923 7.057c0 5.503-4.477 9.98-9.98 9.98zm8.468-18.448A11.91 11.91 0 0 0 12.04 0C5.4 0 0 5.4 0 12.04c0 2.12.553 4.19 1.603 6.012L0 24l6.136-1.567a11.98 11.98 0 0 0 5.904 1.547h.005c6.64 0 12.04-5.4 12.04-12.04 0-3.216-1.252-6.239-3.577-8.608z" />
                  </svg>
                </span>
                <a
                  href="https://wa.me/6281178783903"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  081178783903
                </a>
              </li>

              {/* LinkedIn */}
              <li className="flex items-center gap-3">
                <span className="w-5 h-5 flex items-center justify-center text-sky-400 font-bold text-xs tracking-tighter">
                  in
                </span>
                <a
                  href="https://www.linkedin.com/in/hajrilmalik"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Profil LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Baris Copyright Bawah */}
        <div className="pt-10 mt-10 border-t border-slate-800/80 text-center text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} Hak Cipta: <strong className="text-white font-medium">Campus Academic by Hajril Malik</strong>. Seluruh Hak Dilindungi.
          </p>
        </div>
      </div>
    </footer>
  )
}
