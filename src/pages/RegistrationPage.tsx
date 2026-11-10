import { Navbar, Footer } from '@/components/layout'
import { RegistrationForm } from '@/features/registration'
import { Link } from 'react-router-dom'
import { PATHS } from '@/routes/paths'
import { ArrowLeft, ShieldCheck } from 'lucide-react'

export const RegistrationPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-100/70 text-slate-800">
      <Navbar />

      <main className="flex-1 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto mb-6 flex items-center justify-between">
          <Link
            to={PATHS.HOME}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#6c3b5d] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Halaman Utama</span>
          </Link>

          <div className="flex items-center gap-1 text-xs text-slate-500">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Sistem Pendaftaran Terverifikasi</span>
          </div>
        </div>

        {/* Formulir Pendaftaran Mahasiswa Baru */}
        <RegistrationForm />
      </main>

      <Footer />
    </div>
  )
}

export default RegistrationPage
