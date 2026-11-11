import { Link } from 'react-router-dom'
import { PATHS } from '@/routes/paths'
import {
  useAdmissionOptionsQuery,
  formatCurrency,
} from '@/features/registration'
import { Sparkles, ArrowRight, Check } from 'lucide-react'

export const AdmissionInfoSection = () => {
  const { data: optionsData } = useAdmissionOptionsQuery()
  const admissionTracks = optionsData?.admissionTracks || []

  return (
    <section id="jalur-masuk" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#6c3b5d]">
            Proses Penerimaan
          </h2>
          <p className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">
            Jalur Masuk Mahasiswa Baru
          </p>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Tersedia berbagai pilihan jalur penerimaan sesuai kualifikasi dan prestasi Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {admissionTracks.map((track, idx) => {
            const isFeatured = track.id === 'scholarship' || track.id === 'prestasi'

            return (
              <div
                key={track.id}
                className={`relative rounded-2xl p-6 transition-all flex flex-col justify-between ${
                  isFeatured
                    ? 'bg-white border-2 border-[#6c3b5d] shadow-xl scale-[1.02]'
                    : 'bg-white border border-slate-200/80 shadow-xs hover:shadow-md'
                }`}
              >
                {isFeatured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-[#6c3b5d] text-white text-[11px] font-bold rounded-full uppercase tracking-wider flex items-center gap-1 shadow-sm">
                    <Sparkles className="w-3 h-3" />
                    <span>Unggulan</span>
                  </div>
                )}

                <div>
                  <span className="text-xs font-bold text-slate-400">Jalur 0{idx + 1}</span>
                  <h3 className="text-lg font-bold text-slate-900 mt-1">{track.name}</h3>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    {track.description}
                  </p>

                  <div className="mt-6 pt-5 border-t border-slate-100">
                    <span className="text-[11px] font-semibold text-slate-400 block uppercase">
                      Biaya Formulir
                    </span>
                    <div className="text-2xl font-black text-slate-900 mt-0.5">
                      {track.registrationFee === 0
                        ? 'GRATIS'
                        : formatCurrency(track.registrationFee)}
                    </div>

                    {track.discountPercentage && track.discountPercentage > 0 ? (
                      <div className="mt-2 flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-1 rounded">
                        <Check className="w-3.5 h-3.5" />
                        <span>Potongan Biaya {track.discountPercentage}%</span>
                      </div>
                    ) : (
                      <div className="mt-2 text-xs text-slate-400 py-1">
                        Biaya reguler standar Odoo
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-6 pt-4">
                  <Link
                    to={PATHS.REGISTRATION}
                    className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${
                      isFeatured
                        ? 'bg-[#6c3b5d] hover:bg-[#5b324e] text-white shadow-sm'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                    }`}
                  >
                    <span>Daftar Jalur Ini</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
