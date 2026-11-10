import { Loader2 } from 'lucide-react'
import { cn } from '@/utils/cn'

interface LoadingProps {
  fullScreen?: boolean
  message?: string
  className?: string
}

export const Loading = ({
  fullScreen = false,
  message = 'Loading...',
  className,
}: LoadingProps) => {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center p-8',
        fullScreen && 'fixed inset-0 bg-white/80 backdrop-blur-sm z-50 min-h-screen',
        className
      )}
    >
      <Loader2 className="h-8 w-8 animate-spin text-blue-600 mb-2" />
      {message && <p className="text-sm font-medium text-gray-500">{message}</p>}
    </div>
  )
}
