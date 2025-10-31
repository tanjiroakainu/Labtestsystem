import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { ClientLayout } from '@/layouts/ClientLayout'
import { PublicHome } from '@/pages/PublicHome'

export function AuthAwareHome() {
  const { isAuthenticated, user } = useAuth()

  if (!isAuthenticated) {
    return <PublicHome />
  }

  if (user?.role === 'admin') {
    return <Navigate to="/admin" replace />
  }

  // For authenticated clients, render the layout with outlet
  return (
    <ProtectedRoute requiredRole="client">
      <ClientLayout />
      <Outlet />
    </ProtectedRoute>
  )
}

