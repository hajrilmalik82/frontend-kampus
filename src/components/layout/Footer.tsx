import { GraduationCap, Mail, Phone, MapPin } from 'lucide-react'

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          {/* Kolom 1: Profil */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-[#6c3b5d] text-white flex items-center justify-center">
                <GraduationCap className="w-6 h-6" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Universitas Nusantara
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Lembaga pendidikan tinggi terkemuka berdedikasi melahirkan pemimpin dan profesional berkarakter, berdaya saing global, dan berjiwa technopreneurship.
            </p>
          </div>

          {/* Kolom 2: Kontak PMB */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              Sekretariat PMB
            </h4>
            <div className="space-y-2 text-xs text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#6c3b5d] shrink-0 mt-0.5" />
                <span>Gedung Rektorat Lt. 1, Jl. Pendidikan No. 45, Kampus Utama</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#6c3b5d] shrink-0" />
                <span>(021) 7890-1234 / 0812-3456-789</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#6c3b5d] shrink-0" />
                <span>pmb@nusantara.ac.id</span>
              </div>
            </div>
          </div>

          {/* Kolom 3: Layanan Kampus */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              Layanan Kampus
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li>Sistem Informasi Akademik (SIAKAD)</li>
              <li>Perpustakaan Digital</li>
              <li>Pusat Karir & Alumni</li>
              <li>Lembaga Penelitian (LPPM)</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>&copy; {new Date().getFullYear()} Universitas Nusantara. Seluruh hak cipta dilindungi.</p>
          <p className="text-slate-600">Enterprise Feature-Driven Architecture</p>
        </div>
      </div>
    </footer>
  )
}
