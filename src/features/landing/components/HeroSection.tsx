import { Link } from 'react-router-dom'
import { PATHS } from '@/routes/paths'
import { Award, ArrowRight, Sparkles, BookOpen, Users, Building2 } from 'lucide-react'

export const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 pt-16 pb-24 lg:pt-24 lg:pb-32">
      {/* Background Decorative Blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-tr from-[#6c3b5d]/10 via-purple-100/30 to-transparent blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          {/* Badge Akreditasi */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-50 border border-purple-200/60 text-[#6c3b5d] text-xs font-semibold tracking-wide shadow-xs">
            <Sparkles className="w-4 h-4 text-[#6c3b5d]" />
            <span>Penerimaan Mahasiswa Baru Tahun Akademik 2026/2027</span>
          </div>

          {/* Heading Utama */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
            Membangun Masa Depan Gemilang Bersama{' '}
            <span className="text-[#6c3b5d] underline decoration-[#6c3b5d]/30 decoration-wavy">
              Universitas Nusantara
            </span>
          </h1>

          {/* Subtitle Deskripsi */}
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Kampus berakreditasi unggul dengan kurikulum berbasis industri teknologi, fasilitas riset kelas dunia, dan program beasiswa berkesinambungan.
          </p>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to={PATHS.REGISTRATION}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#6c3b5d] hover:bg-[#5b324e] text-white font-semibold text-base shadow-lg shadow-[#6c3b5d]/25 hover:shadow-xl hover:shadow-[#6c3b5d]/30 transition-all active:scale-[0.98]"
            >
              <span>Isi Formulir Pendaftaran</span>
              <ArrowRight className="w-5 h-5" />
            </Link>

            <a
              href="#fakultas"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 font-semibold text-base transition-colors shadow-xs"
            >
              <span>Jelajahi Program Studi</span>
            </a>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-12 border-t border-slate-200/80 mt-12">
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-1.5 text-2xl sm:text-3xl font-extrabold text-[#6c3b5d]">
                <Award className="w-6 h-6" />
                <span>Unggul</span>
              </div>
              <span className="text-xs sm:text-sm text-slate-500 mt-1">Akreditasi BAN-PT</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="flex items-center gap-1.5 text-2xl sm:text-3xl font-extrabold text-slate-900">
                <Users className="w-6 h-6 text-[#6c3b5d]" />
                <span>15.000+</span>
              </div>
              <span className="text-xs sm:text-sm text-slate-500 mt-1">Mahasiswa Aktif</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="flex items-center gap-1.5 text-2xl sm:text-3xl font-extrabold text-slate-900">
                <BookOpen className="w-6 h-6 text-[#6c3b5d]" />
                <span>10+</span>
              </div>
              <span className="text-xs sm:text-sm text-slate-500 mt-1">Program Studi Pilihan</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="flex items-center gap-1.5 text-2xl sm:text-3xl font-extrabold text-slate-900">
                <Building2 className="w-6 h-6 text-[#6c3b5d]" />
                <span>95%</span>
              </div>
              <span className="text-xs sm:text-sm text-slate-500 mt-1">Lulusan Langsung Kerja</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
