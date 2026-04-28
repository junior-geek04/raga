import { Navigate, useLocation } from 'react-router-dom'
import type { ReactNode } from 'react'
import { useAuthStore } from '../store/authStore'

type ProtectedRouteProps = {
  children: ReactNode
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { user, isLoading } = useAuthStore()
  const location = useLocation()

  if (isLoading) {
    return (
      <div className='page-loader'>
        <div className='loader-card'>Checking session...</div>
      </div>
    )
  }

  if (!user) {
    return <Navigate to='/login' replace state={{ from: location }} />
  }

  return <>{children}</>
}
