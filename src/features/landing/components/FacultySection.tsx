import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { PATHS } from '@/routes/paths'
import {
  useAdmissionOptionsQuery,
  formatCurrency,
} from '@/features/registration'
import { ArrowUpRight, CheckCircle } from 'lucide-react'

export const FacultySection = () => {
  const { data: optionsData } = useAdmissionOptionsQuery()

  const faculties = useMemo(() => optionsData?.faculties || [], [optionsData])
  const studyPrograms = useMemo(() => optionsData?.studyPrograms || [], [optionsData])

  const [selectedFacultyId, setSelectedFacultyId] = useState<string>('')

  // Pastikan ID fakultas aktif selalu valid
  const activeFaculty = useMemo(() => {
    if (!faculties.length) return null
    return faculties.find((f) => f.id === selectedFacultyId) || faculties[0]
  }, [faculties, selectedFacultyId])

  const prodis = useMemo(() => {
    if (!activeFaculty) return []
    return studyPrograms.filter((p) => String(p.facultyId) === String(activeFaculty.id))
  }, [studyPrograms, activeFaculty])

  if (!activeFaculty) return null

  return (
    <section id="fakultas" className="py-20 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#6c3b5d]">
            Pilihan Akademik
          </h2>
          <p className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">
            Fakultas & Program Studi
          </p>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Pilih disiplin ilmu yang sesuai dengan bakat dan ambisi karier Anda di era digital.
          </p>
        </div>

        {/* Tab Fakultas */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
          {faculties.map((faculty) => {
            const isActive = activeFaculty.id === faculty.id
            return (
              <button
                key={faculty.id}
                onClick={() => setSelectedFacultyId(faculty.id)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-[#6c3b5d] text-white shadow-md shadow-[#6c3b5d]/20'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {faculty.code} - {faculty.name}
              </button>
            )
          })}
        </div>

        {/* Detail Fakultas Aktif */}
        <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200/80 mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
            <div>
              <span className="text-xs font-bold text-[#6c3b5d] uppercase tracking-wider">
                Fakultas Terpilih
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                {activeFaculty.name}
              </h3>
              <p className="text-sm text-slate-600 mt-1 max-w-xl">
                {activeFaculty.description || `Program studi unggulan di bawah naungan ${activeFaculty.name}.`}
              </p>
            </div>
            <Link
              to={PATHS.REGISTRATION}
              className="inline-flex items-center gap-1.5 self-start md:self-auto px-4 py-2 rounded-lg bg-white border border-slate-300 text-xs font-semibold text-slate-800 hover:border-[#6c3b5d] hover:text-[#6c3b5d] transition-colors shadow-xs"
            >
              <span>Daftar di Fakultas Ini</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Grid Program Studi dalam Fakultas Ini */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            {prodis.map((program) => (
              <div
                key={program.id}
                className="bg-white rounded-xl p-5 border border-slate-200/70 hover:shadow-md transition-shadow flex items-start justify-between"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-purple-50 text-[#6c3b5d] font-bold text-xs">
                      {program.degree}
                    </span>
                    <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                      {program.name}
                    </h4>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 pt-1">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Akreditasi Unggul & Kurikulum Odoo</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[11px] text-slate-400 block">Daftar Ulang:</span>
                  <span className="text-sm font-bold text-[#6c3b5d]">
                    {formatCurrency(program.tuitionFee)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
