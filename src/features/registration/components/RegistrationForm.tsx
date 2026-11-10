import { useState, useMemo, type FormEvent } from 'react'
import {
  DUMMY_FACULTIES,
  DUMMY_STUDY_PROGRAMS,
  DUMMY_ADMISSION_TRACKS,
  formatCurrency,
} from '../data/dummyData'
import type { RegistrationFormData } from '../types'
import { CheckCircle2, ChevronDown } from 'lucide-react'

interface RegistrationFormProps {
  onSuccess?: (data: RegistrationFormData) => void
}

export const RegistrationForm = ({ onSuccess }: RegistrationFormProps) => {
  // Form State
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [schoolOrigin, setSchoolOrigin] = useState('')
  const [selectedFacultyId, setSelectedFacultyId] = useState('')
  const [selectedStudyProgramId, setSelectedStudyProgramId] = useState('')
  const [selectedAdmissionTrackId, setSelectedAdmissionTrackId] = useState('reguler')

  // UI Feedback State
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [submittedData, setSubmittedData] = useState<RegistrationFormData | null>(null)

  // 1. Filter Program Studi berdasarkan Fakultas yang dipilih
  const availableStudyPrograms = useMemo(() => {
    if (!selectedFacultyId) return []
    return DUMMY_STUDY_PROGRAMS.filter((p) => p.facultyId === selectedFacultyId)
  }, [selectedFacultyId])

  // 2. Hitung Biaya Pendaftaran secara dinamis berdasarkan Jalur Masuk
  const currentAdmissionTrack = useMemo(() => {
    return (
      DUMMY_ADMISSION_TRACKS.find((track) => track.id === selectedAdmissionTrackId) ||
      DUMMY_ADMISSION_TRACKS[0]
    )
  }, [selectedAdmissionTrackId])

  const registrationFee = currentAdmissionTrack.registrationFee

  // 3. Hitung Biaya Daftar Ulang secara dinamis berdasarkan Program Studi & Jalur Masuk
  const currentStudyProgram = useMemo(() => {
    return DUMMY_STUDY_PROGRAMS.find((p) => p.id === selectedStudyProgramId)
  }, [selectedStudyProgramId])

  const reRegistrationFee = useMemo(() => {
    if (!currentStudyProgram) return 4500000 // Default baseline sesuai tampilan mockup
    const baseFee = currentStudyProgram.tuitionFee
    const discount = currentAdmissionTrack.discountPercentage || 0
    return baseFee - (baseFee * discount) / 100
  }, [currentStudyProgram, currentAdmissionTrack])

  // Reset prodi jika fakultas berganti
  const handleFacultyChange = (facultyId: string) => {
    setSelectedFacultyId(facultyId)
    setSelectedStudyProgramId('')
  }

  // Handle Form Submit
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()

    const formData: RegistrationFormData = {
      fullName,
      email,
      phoneNumber,
      schoolOrigin,
      facultyId: selectedFacultyId,
      studyProgramId: selectedStudyProgramId,
      admissionTrackId: selectedAdmissionTrackId,
      registrationFee,
      reRegistrationFee,
    }

    setSubmittedData(formData)
    setIsSubmitted(true)
    onSuccess?.(formData)
  }

  const handleReset = () => {
    setFullName('')
    setEmail('')
    setPhoneNumber('')
    setSchoolOrigin('')
    setSelectedFacultyId('')
    setSelectedStudyProgramId('')
    setSelectedAdmissionTrackId('reguler')
    setIsSubmitted(false)
    setSubmittedData(null)
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Kartu Formulir Pendaftaran */}
      <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
        {/* Header Kartu - Mengikuti desain warna plum/maroon pada gambar */}
        <div className="bg-[#6c3b5d] text-white px-8 py-5">
          <h2 className="text-xl md:text-2xl font-bold tracking-normal">
            Pendaftaran Mahasiswa Baru
          </h2>
        </div>

        {/* Konten Form */}
        <div className="p-6 md:p-8">
          <p className="text-slate-600 text-sm mb-6">
            Silakan isi formulir di bawah ini dengan informasi yang benar.
          </p>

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

            {/* Baris 3: Dropdown Fakultas & Program Studi (Dinamis & Berkaitan) */}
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
                    {DUMMY_FACULTIES.map((faculty) => (
                      <option key={faculty.id} value={faculty.id}>
                        {faculty.name}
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

            {/* Baris 4: Jalur Masuk */}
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
                  {DUMMY_ADMISSION_TRACKS.map((track) => (
                    <option key={track.id} value={track.id}>
                      {track.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Baris 5: Biaya Pendaftaran & Biaya Daftar Ulang (Read-only / Terkalkulasi Otomatis) */}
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

            {/* Tombol Submit */}
            <div className="pt-4 flex justify-center">
              <button
                type="submit"
                className="w-full max-w-md py-3 px-6 rounded-full bg-[#6c3b5d] hover:bg-[#5b324e] active:scale-[0.99] text-white font-medium text-sm transition-all shadow-md hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-[#6c3b5d]/20"
              >
                Kirim Pendaftaran
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Modal / Dialog Konfirmasi Sukses */}
      {isSubmitted && submittedData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 space-y-5 animate-scale-up">
            <div className="flex items-center space-x-3 text-emerald-600">
              <CheckCircle2 className="w-8 h-8" />
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Pendaftaran Berhasil Dikirim!
                </h3>
                <p className="text-xs text-slate-500">
                  Data dummy berhasil diproses secara lokal.
                </p>
              </div>
            </div>

            <div className="bg-slate-50 rounded-xl p-4 text-xs space-y-2 border border-slate-200/70">
              <div className="flex justify-between py-1 border-b border-slate-200/50">
                <span className="text-slate-500">Nama Calon Mahasiswa:</span>
                <span className="font-semibold text-slate-800">{submittedData.fullName}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200/50">
                <span className="text-slate-500">Email:</span>
                <span className="font-semibold text-slate-800">{submittedData.email}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200/50">
                <span className="text-slate-500">WhatsApp:</span>
                <span className="font-semibold text-slate-800">{submittedData.phoneNumber}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200/50">
                <span className="text-slate-500">Program Studi:</span>
                <span className="font-semibold text-slate-800">
                  {currentStudyProgram?.name || '-'}
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200/50">
                <span className="text-slate-500">Jalur Masuk:</span>
                <span className="font-semibold text-slate-800">
                  {currentAdmissionTrack.name}
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-200/50">
                <span className="text-slate-500">Biaya Pendaftaran:</span>
                <span className="font-bold text-[#6c3b5d]">
                  {formatCurrency(submittedData.registrationFee, 'Rp ')}
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Estimasi Biaya Daftar Ulang:</span>
                <span className="font-bold text-emerald-700">
                  {formatCurrency(submittedData.reRegistrationFee, 'Rp ')}
                </span>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
              >
                Tutup & Isi Ulang
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
