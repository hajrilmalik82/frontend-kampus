import { useQuery, useMutation } from '@tanstack/react-query'
import { isAxiosError } from 'axios'
import apiClient from '@/lib/axios'
import type {
  AdmissionOptionsResponse,
  AdmissionOptionsData,
  AdmissionSubmitPayload,
  AdmissionSubmitResponse,
  AdmissionSubmitResult,
} from '../types'
import {
  DUMMY_FACULTIES,
  DUMMY_STUDY_PROGRAMS,
  DUMMY_ADMISSION_TRACKS,
} from '../data/dummyData'

export const ADMISSION_KEYS = {
  all: ['admission'] as const,
  options: () => [...ADMISSION_KEYS.all, 'options'] as const,
}

// Fallback jika backend sedang offline saat development
const FALLBACK_OPTIONS_DATA: AdmissionOptionsData = {
  faculties: DUMMY_FACULTIES,
  studyPrograms: DUMMY_STUDY_PROGRAMS,
  admissionTracks: DUMMY_ADMISSION_TRACKS,
  feeMatrix: {
    regular: {
      '': { registration: 250000, reregistration: 4500000 },
    },
    scholarship: {
      '': { registration: 0, reregistration: 0 },
    },
    transfer: {
      '': { registration: 350000, reregistration: 4500000 },
    },
  },
  defaultReRegistrationFee: 4500000,
}

export const admissionApi = {
  getOptions: async (): Promise<AdmissionOptionsData> => {
    const { data } = await apiClient.get<AdmissionOptionsResponse>('/api/admission/options')
    if (data.status === 'success' && data.data) {
      return data.data
    }
    throw new Error(data.message || 'Gagal memuat data pendaftaran dari server.')
  },

  submit: async (payload: AdmissionSubmitPayload): Promise<AdmissionSubmitResult> => {
    try {
      const { data } = await apiClient.post<AdmissionSubmitResponse>(
        '/api/admission/submit',
        payload
      )
      if (data.status === 'success' && data.data) {
        return data.data
      }
      throw new Error(data.message || 'Gagal mengirim formulir pendaftaran.')
    } catch (err: unknown) {
      if (isAxiosError(err) && err.response?.data?.message) {
        throw new Error(err.response.data.message, { cause: err })
      }
      if (err instanceof Error) {
        throw err
      }
      throw new Error('Terjadi kesalahan yang tidak terduga saat mengirim data.', { cause: err })
    }
  },
}

/**
 * Hook untuk mengambil data opsi pendaftaran (Fakultas, Prodi, Jalur, Fee Matrix)
 */
export const useAdmissionOptionsQuery = () => {
  return useQuery({
    queryKey: ADMISSION_KEYS.options(),
    queryFn: admissionApi.getOptions,
    placeholderData: FALLBACK_OPTIONS_DATA,
    staleTime: 1000 * 60 * 10, // 10 menit cache
  })
}

/**
 * Hook untuk submit pendaftaran ke backend
 */
export const useSubmitAdmissionMutation = () => {
  return useMutation({
    mutationFn: admissionApi.submit,
  })
}
