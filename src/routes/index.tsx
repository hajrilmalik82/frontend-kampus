import { lazy, Suspense } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import { Loading } from '@/components/feedback/Loading'
import { PATHS } from './paths'

// Lazy loaded pages for optimal bundle splitting
const LandingPage = lazy(() => import('@/pages/LandingPage'))
const RegistrationPage = lazy(() => import('@/pages/RegistrationPage'))

export const router = createBrowserRouter([
  {
    path: PATHS.HOME,
    element: (
      <Suspense fallback={<Loading fullScreen message="Memuat Beranda Kampus..." />}>
        <LandingPage />
      </Suspense>
    ),
  },
  {
    path: PATHS.REGISTRATION,
    element: (
      <Suspense fallback={<Loading fullScreen message="Memuat Formulir Pendaftaran..." />}>
        <RegistrationPage />
      </Suspense>
    ),
  },
])
