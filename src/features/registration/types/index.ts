export interface Faculty {
  id: string
  name: string
  code: string
  description?: string
}

export interface StudyProgram {
  id: string
  name: string
  code?: string
  degree: string
  facultyId: string
  tuitionFee: number
}

export interface AdmissionTrack {
  id: string
  name: string
  description: string
  registrationFee: number
  discountPercentage?: number
}

export interface FeeItem {
  registration: number
  reregistration: number
}

export type FeeMatrix = Record<string, Record<string, FeeItem>>

export interface AdmissionOptionsData {
  faculties: Faculty[]
  studyPrograms: StudyProgram[]
  admissionTracks: AdmissionTrack[]
  feeMatrix: FeeMatrix
  defaultReRegistrationFee: number
}

export interface AdmissionOptionsResponse {
  status: 'success' | 'error'
  data: AdmissionOptionsData
  message?: string
}

export interface AdmissionSubmitPayload {
  fullName: string
  email: string
  phoneNumber: string
  schoolOrigin?: string
  facultyId: string
  studyProgramId: string
  admissionTrackId: string
}

export interface AdmissionSubmitResult {
  id: number
  registrationNumber: string
  fullName: string
  email: string
  phoneNumber: string
  schoolOrigin: string
  facultyId: string
  facultyName: string
  studyProgramId: string
  studyProgramName: string
  admissionTrackId: string
  registrationFee: number
  reRegistrationFee: number
  state: string
}

export interface AdmissionSubmitResponse {
  status: 'success' | 'error'
  data: AdmissionSubmitResult
  message?: string
}
