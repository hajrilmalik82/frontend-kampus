import type { Faculty, StudyProgram, AdmissionTrack } from '../types'

/**
 * Dummy Data Fakultas
 * Data ini disiapkan agar nantinya mudah digantikan oleh fetch API backend.
 */
export const DUMMY_FACULTIES: Faculty[] = [
  {
    id: 'f-ft',
    name: 'Fakultas Teknik & Teknologi Informasi',
    code: 'FTTI',
    description: 'Pusat keunggulan rekayasa teknologi, kecerdasan buatan, dan komputasi awan.',
  },
  {
    id: 'f-feb',
    name: 'Fakultas Ekonomi & Bisnis Digital',
    code: 'FEBD',
    description: 'Mencetak inovator finansial, entrepreneur teknologi, dan analis pasar global.',
  },
  {
    id: 'f-fkom',
    name: 'Fakultas Komunikasi & Desain Kreatif',
    code: 'FKDK',
    description: 'Mengembangkan kreativitas media digital, komunikasi strategis, dan UI/UX design.',
  },
  {
    id: 'f-fkes',
    name: 'Fakultas Ilmu Kesehatan',
    code: 'FIKES',
    description: 'Mempersiapkan tenaga medis dan farmasi handal berstandar internasional.',
  },
]

/**
 * Dummy Data Program Studi
 * Terkoneksi dengan facultyId agar dropdown prodi dinamis mengikuti fakultas terpilih.
 */
export const DUMMY_STUDY_PROGRAMS: StudyProgram[] = [
  // FTTI
  { id: 'p-ti', facultyId: 'f-ft', name: 'S1 Teknik Informatika', degree: 'S1', tuitionFee: 4500000 },
  { id: 'p-si', facultyId: 'f-ft', name: 'S1 Sistem Informasi', degree: 'S1', tuitionFee: 4200000 },
  { id: 'p-te', facultyId: 'f-ft', name: 'S1 Teknik Elektro', degree: 'S1', tuitionFee: 4500000 },
  { id: 'p-rpl', facultyId: 'f-ft', name: 'D3 Rekayasa Perangkat Lunak', degree: 'D3', tuitionFee: 3500000 },

  // FEBD
  { id: 'p-man', facultyId: 'f-feb', name: 'S1 Manajemen Bisnis Digital', degree: 'S1', tuitionFee: 4000000 },
  { id: 'p-akt', facultyId: 'f-feb', name: 'S1 Akuntansi Forensik', degree: 'S1', tuitionFee: 3800000 },

  // FKDK
  { id: 'p-dkv', facultyId: 'f-fkom', name: 'S1 Desain Komunikasi Visual', degree: 'S1', tuitionFee: 4300000 },
  { id: 'p-ilkom', facultyId: 'f-fkom', name: 'S1 Ilmu Komunikasi', degree: 'S1', tuitionFee: 3900000 },

  // FIKES
  { id: 'p-far', facultyId: 'f-fkes', name: 'S1 Farmasi Klinis', degree: 'S1', tuitionFee: 5500000 },
  { id: 'p-gizi', facultyId: 'f-fkes', name: 'S1 Ilmu Gizi', degree: 'S1', tuitionFee: 4200000 },
]

/**
 * Dummy Data Jalur Masuk
 * Menentukan biaya pendaftaran & potongan daftar ulang jika ada.
 */
export const DUMMY_ADMISSION_TRACKS: AdmissionTrack[] = [
  {
    id: 'reguler',
    name: 'Reguler',
    description: 'Jalur seleksi tes potensi akademik berbasis daring/luring.',
    registrationFee: 250000,
    discountPercentage: 0,
  },
  {
    id: 'prestasi',
    name: 'Jalur Prestasi (Akademik & Non-Akademik)',
    description: 'Bebas tes seleksi untuk peraih juara tingkat kota/provinsi/nasional.',
    registrationFee: 150000,
    discountPercentage: 20, // Diskon 20% biaya daftar ulang
  },
  {
    id: 'beasiswa-penuh',
    name: 'Jalur Beasiswa Unggulan',
    description: 'Program beasiswa bebas biaya pendaftaran bagi ranking 1-5 sekolah.',
    registrationFee: 0,
    discountPercentage: 50,
  },
  {
    id: 'undangan',
    name: 'Jalur Kemitraan Sekolah',
    description: 'Seleksi khusus siswa dari sekolah mitra berakreditasi A.',
    registrationFee: 200000,
    discountPercentage: 10,
  },
]

/**
 * Helper formatter uang ke format Rupiah standar Indonesia
 * Contoh: 250000 -> "Rp 250.000,00"
 */
export const formatCurrency = (amount: number, prefix: string = 'Rp '): string => {
  const formatted = new Intl.NumberFormat('id-ID', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
  return `${prefix}${formatted}`
}
