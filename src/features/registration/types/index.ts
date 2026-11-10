export interface StudyProgram {
  id: string
  name: string
  degree: 'S1' | 'D3' | 'S2'
  facultyId: string
  tuitionFee: number // Biaya daftar ulang per semester
}

export interface Faculty {
  id: string
  name: string
  code: string
  description?: string
  icon?: string
}

export interface AdmissionTrack {
  id: string
  name: string
  description: string
  registrationFee: number // Biaya pendaftaran
  discountPercentage?: number // Potongan daftar ulang jika ada
}

export interface RegistrationFormData {
  fullName: string
  email: string
  phoneNumber: string
  schoolOrigin: string
  facultyId: string
  studyProgramId: string
  admissionTrackId: string
  registrationFee: number
  reRegistrationFee: number
}
