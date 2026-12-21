import { useState, useMemo, type FormEvent } from 'react'
import { env } from '@/config/env'
import {
  useAdmissionOptionsQuery,
  useSubmitAdmissionMutation,
} from '../api'
import type { AdmissionSubmitResult } from '../types'
import { formatCurrency } from '../data/dummyData'
import { CheckCircle2, ChevronDown, AlertCircle, RefreshCw } from 'lucide-react'

interface RegistrationFormProps {
  onSuccess?: (result: AdmissionSubmitResult) => void
}

export const RegistrationForm = ({ onSuccess }: RegistrationFormProps) => {
  // Ambil data options dari API Odoo (/api/admission/options)
  const {
    data: optionsData,
    isLoading: isOptionsLoading,
    isError: isOptionsError,
    refetch,
  } = useAdmissionOptionsQuery()

  // Form State
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [schoolOrigin, setSchoolOrigin] = useState('')
  const [selectedFacultyId, setSelectedFacultyId] = useState('')
  const [selectedStudyProgramId, setSelectedStudyProgramId] = useState('')
  const [selectedAdmissionTrackId, setSelectedAdmissionTrackId] = useState('regular')

  // UI Feedback State
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [submittedResult, setSubmittedResult] = useState<AdmissionSubmitResult | null>(null)

  // Mutation untuk submit data ke backend (/api/admission/submit)
  const submitMutation = useSubmitAdmissionMutation()

  // 1. Filter Program Studi berdasarkan Fakultas yang dipilih
  const availableStudyPrograms = useMemo(() => {
    if (!selectedFacultyId || !optionsData?.studyPrograms) return []
    return optionsData.studyPrograms.filter((p) => String(p.facultyId) === String(selectedFacultyId))
  }, [selectedFacultyId, optionsData])

  // 2. Hitung Biaya Pendaftaran secara dinamis dari feeMatrix backend
  const registrationFee = useMemo(() => {
    const feeMatrix = optionsData?.feeMatrix
    if (feeMatrix?.[selectedAdmissionTrackId]) {
      const trackFees = feeMatrix[selectedAdmissionTrackId]
      if (selectedStudyProgramId && trackFees[selectedStudyProgramId]) {
        return trackFees[selectedStudyProgramId].registration
      }
      if (trackFees[''] !== undefined) {
        return trackFees[''].registration
      }
    }
    const track = optionsData?.admissionTracks.find((t) => t.id === selectedAdmissionTrackId)
    return track?.registrationFee ?? 250000
  }, [optionsData, selectedAdmissionTrackId, selectedStudyProgramId])

  // 3. Hitung Biaya Daftar Ulang secara dinamis dari feeMatrix backend
  const reRegistrationFee = useMemo(() => {
    const feeMatrix = optionsData?.feeMatrix
    if (feeMatrix?.[selectedAdmissionTrackId]) {
      const trackFees = feeMatrix[selectedAdmissionTrackId]
      if (selectedStudyProgramId && trackFees[selectedStudyProgramId]) {
        return trackFees[selectedStudyProgramId].reregistration
      }
      if (trackFees[''] !== undefined) {
        return trackFees[''].reregistration
      }
    }
    const program = optionsData?.studyPrograms.find((p) => String(p.id) === String(selectedStudyProgramId))
    return program?.tuitionFee ?? optionsData?.defaultReRegistrationFee ?? 4500000
  }, [optionsData, selectedAdmissionTrackId, selectedStudyProgramId])

  // Reset prodi jika fakultas berganti
  const handleFacultyChange = (facultyId: string) => {
    setSelectedFacultyId(facultyId)
    setSelectedStudyProgramId('')
  }

  // Handle Form Submit ke Backend
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    try {
      const result = await submitMutation.mutateAsync({
        fullName,
        email,
        phoneNumber,
        schoolOrigin: schoolOrigin || '',
        facultyId: selectedFacultyId,
        studyProgramId: selectedStudyProgramId,
        admissionTrackId: selectedAdmissionTrackId,
      })

      setSubmittedResult(result)
      setIsSubmitted(true)
      onSuccess?.(result)
    } catch {
      // Error ditangani secara visual via submitMutation.error
    }
  }

  const handleReset = () => {
    setFullName('')
    setEmail('')
    setPhoneNumber('')
    setSchoolOrigin('')
    setSelectedFacultyId('')
    setSelectedStudyProgramId('')
    setSelectedAdmissionTrackId('regular')
    setIsSubmitted(false)
    setSubmittedResult(null)
    submitMutation.reset()
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Kartu Formulir Pendaftaran */}
      <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
        {/* Header Kartu - Mengikuti desain warna plum/maroon pada gambar */}
        <div className="bg-[#6c3b5d] text-white px-8 py-5 flex items-center justify-between">
          <h2 className="text-xl md:text-2xl font-bold tracking-normal">
            Pendaftaran Mahasiswa Baru
          </h2>
          {isOptionsLoading && (
            <span className="text-xs text-purple-200 flex items-center gap-1.5 animate-pulse">
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              Sinkronisasi data API...
            </span>
          )}
        </div>

        {/* Konten Form */}
        <div className="p-6 md:p-8">
          <p className="text-slate-600 text-sm mb-6">
            Silakan isi formulir di bawah ini dengan informasi yang benar.
          </p>

          {/* Notifikasi Error dari Backend (Misal: Email sudah terdaftar / 400 Bad Request) */}
          {submitMutation.isError && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold">Pendaftaran Gagal Diproses</p>
                <p className="text-xs text-red-600 mt-0.5">
                  {(submitMutation.error as Error)?.message || 'Terjadi kesalahan pada server backend.'}
                </p>
              </div>
            </div>
          )}

          {/* Notifikasi Jika Backend Offline (Odoo belum dinyalakan) */}
          {isOptionsError && (
            <div className="mb-6 p-3.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-center justify-between">
              <span>
                Backend Odoo (<code>{env.API_BASE_URL}</code>) sedang tidak dapat dijangkau. Menampilkan data cadangan lokal.
              </span>
              <button
                type="button"
                onClick={() => refetch()}
                className="px-2.5 py-1 rounded bg-amber-100 hover:bg-amber-200 font-medium transition-colors"
              >
                Coba Hubungkan
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Baris 1: Nama Lengkap & Alamat Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-slate-700">
                  Nama Lengkap <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: John Doe"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6c3b5d]/30 focus:border-[#6c3b5d] transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-slate-700">
                  Alamat Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="Contoh: john@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6c3b5d]/30 focus:border-[#6c3b5d] transition-all"
                />
              </div>
            </div>

            {/* Baris 2: Nomor HP/WhatsApp & Asal Sekolah */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-slate-700">
                  Nomor HP/WhatsApp <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder="Contoh: 08123456789"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6c3b5d]/30 focus:border-[#6c3b5d] transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-slate-700">
                  Asal Sekolah
                </label>
                <input
                  type="text"
                  placeholder="Contoh: SMA 1"
                  value={schoolOrigin}
                  onChange={(e) => setSchoolOrigin(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md border border-slate-300 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#6c3b5d]/30 focus:border-[#6c3b5d] transition-all"
                />
              </div>
            </div>

            {/* Baris 3: Dropdown Fakultas & Program Studi (Data dari API Odoo) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-slate-700">
                  Fakultas <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    required
                    value={selectedFacultyId}
                    onChange={(e) => handleFacultyChange(e.target.value)}
                    className="w-full appearance-none px-3.5 py-2.5 pr-10 rounded-md border border-slate-300 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6c3b5d]/30 focus:border-[#6c3b5d] transition-all cursor-pointer"
                  >
                    <option value="">-- Pilih Fakultas --</option>
                    {(optionsData?.faculties || []).map((faculty) => (
                      <option key={faculty.id} value={faculty.id}>
                        {faculty.name} ({faculty.code})
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-slate-700">
                  Program Studi <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    required
                    disabled={!selectedFacultyId}
                    value={selectedStudyProgramId}
                    onChange={(e) => setSelectedStudyProgramId(e.target.value)}
                    className={`w-full appearance-none px-3.5 py-2.5 pr-10 rounded-md border text-sm transition-all cursor-pointer ${
                      !selectedFacultyId
                        ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                        : 'bg-white border-slate-300 text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6c3b5d]/30 focus:border-[#6c3b5d]'
                    }`}
                  >
                    <option value="">-- Pilih Program Studi --</option>
                    {availableStudyPrograms.map((program) => (
                      <option key={program.id} value={program.id}>
                        {program.name} ({program.degree})
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Baris 4: Jalur Masuk (Data dari API Odoo) */}
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-slate-700">
                Jalur Masuk <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select
                  required
                  value={selectedAdmissionTrackId}
                  onChange={(e) => setSelectedAdmissionTrackId(e.target.value)}
                  className="w-full appearance-none px-3.5 py-2.5 pr-10 rounded-md border border-slate-300 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#6c3b5d]/30 focus:border-[#6c3b5d] transition-all cursor-pointer"
                >
                  {(optionsData?.admissionTracks || []).map((track) => (
                    <option key={track.id} value={track.id}>
                      {track.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Baris 5: Biaya Pendaftaran & Biaya Daftar Ulang (Terkalkulasi Dinamis dari FeeMatrix) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-slate-700">
                  Biaya Pendaftaran
                </label>
                <input
                  type="text"
                  readOnly
                  disabled
                  value={formatCurrency(registrationFee, 'Rp ')}
                  className="w-full px-3.5 py-2.5 rounded-md border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-700 cursor-not-allowed select-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-slate-700">
                  Biaya Daftar Ulang
                </label>
                <input
                  type="text"
                  readOnly
                  disabled
                  value={formatCurrency(reRegistrationFee, 'Rp ')}
                  className="w-full px-3.5 py-2.5 rounded-md border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-700 cursor-not-allowed select-none"
                />
              </div>
            </div>

            {/* Tombol Submit dengan Indikator Loading */}
            <div className="pt-4 flex justify-center">
              <button
                type="submit"
                disabled={submitMutation.isPending}
                className="w-full max-w-md py-3 px-6 rounded-full bg-[#6c3b5d] hover:bg-[#5b324e] active:scale-[0.99] text-white font-medium text-sm transition-all shadow-md hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-[#6c3b5d]/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {submitMutation.isPending && (
                  <RefreshCw className="w-4 h-4 animate-spin text-white" />
                )}
                <span>{submitMutation.isPending ? 'Mengirim Data...' : 'Kirim Pendaftaran'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Modal / Dialog Konfirmasi Sukses dari Backend Odoo */}
      {isSubmitted && submittedResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 space-y-5">
            <div className="flex items-center space-x-3 text-emerald-600">
              <CheckCircle2 className="w-8 h-8 shrink-0" />
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Pendaftaran Berhasil Dikirim!
                </h3>
                <p className="text-xs text-slate-500">
                  Data Anda telah resmi tersimpan di server Odoo PMB.
                </p>
              </div>
            </div>

            {/* Nomor Registrasi Resmi */}
            <div className="bg-purple-50/70 border border-purple-200/80 rounded-xl p-3.5 text-center">
              <span className="text-[11px] font-semibold text-purple-700 uppercase tracking-wider block">
                Nomor Registrasi Mahasiswa
              </span>
              <span className="text-2xl font-black text-[#6c3b5d] tracking-wide block mt-0.5">
                {submittedResult.registrationNumber}
              </span>
            </div>

            <div className="bg-slate-50 rounded-xl p-4 text-xs space-y-2 border border-slate-200/70">
              <div className="flex justify-between py-1 border-b border-slate-200/50">
                <span className="text-slate-500">Nama Calon Mahasiswa:</span>
                <span className="font-semibold text-slate-800">{submittedResult.fullName}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200/50">
                <span className="text-slate-500">Email:</span>
                <span className="font-semibold text-slate-800">{submittedResult.email}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200/50">
                <span className="text-slate-500">WhatsApp:</span>
                <span className="font-semibold text-slate-800">{submittedResult.phoneNumber}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200/50">
                <span className="text-slate-500">Fakultas:</span>
                <span className="font-semibold text-slate-800">{submittedResult.facultyName}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200/50">
                <span className="text-slate-500">Program Studi:</span>
                <span className="font-semibold text-slate-800">
                  {submittedResult.studyProgramName}
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200/50">
                <span className="text-slate-500">Biaya Pendaftaran:</span>
                <span className="font-bold text-[#6c3b5d]">
                  {formatCurrency(submittedResult.registrationFee, 'Rp ')}
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Biaya Daftar Ulang:</span>
                <span className="font-bold text-emerald-700">
                  {formatCurrency(submittedResult.reRegistrationFee, 'Rp ')}
                </span>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
              >
                Selesai & Daftar Calon Lain
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
