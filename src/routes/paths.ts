export const PATHS = {
  HOME: '/',
  REGISTRATION: '/pendaftaran',
} as const

export type AppPath = (typeof PATHS)[keyof typeof PATHS]
