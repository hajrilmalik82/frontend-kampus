import { Link, useLocation } from 'react-router-dom'
import { PATHS } from '@/routes/paths'
import { GraduationCap, ArrowRight } from 'lucide-react'

export const Navbar = () => {
  const location = useLocation()
  const isPendaftaran = location.pathname === PATHS.REGISTRATION

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo Kampus */}
        <Link to={PATHS.HOME} className="flex items-center space-x-3 group">
          <div className="w-11 h-11 rounded-xl bg-[#6c3b5d] text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight text-slate-900 block leading-tight">
              Universitas Nusantara
            </span>
            <span className="text-xs text-slate-500 font-medium tracking-wide uppercase">
              Excellence & Innovation
            </span>
          </div>
        </Link>

        {/* Menu Navigasi Desktop */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-600">
          <Link to={PATHS.HOME} className="hover:text-[#6c3b5d] transition-colors">
            Beranda
          </Link>
          <a href="/#fakultas" className="hover:text-[#6c3b5d] transition-colors">
            Fakultas & Prodi
          </a>
          <a href="/#jalur-masuk" className="hover:text-[#6c3b5d] transition-colors">
            Jalur Masuk
          </a>
        </nav>

        {/* CTA Button */}
        <div>
          {isPendaftaran ? (
            <Link
              to={PATHS.HOME}
              className="inline-flex items-center text-sm font-medium text-slate-600 hover:text-[#6c3b5d] transition-colors"
            >
              &larr; Kembali ke Beranda
            </Link>
          ) : (
            <Link
              to={PATHS.REGISTRATION}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#6c3b5d] hover:bg-[#5b324e] text-white text-sm font-semibold shadow-md hover:shadow-lg transition-all active:scale-95"
            >
              <span>Daftar Sekarang</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
