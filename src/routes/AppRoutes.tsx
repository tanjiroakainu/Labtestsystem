import { Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { AdminLayout } from '@/layouts/AdminLayout'
import { ClientLayout } from '@/layouts/ClientLayout'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { AuthAwareHome } from '@/components/AuthAwareHome'
import { Login } from '@/pages/Login'
import { Register } from '@/pages/Register'
import { AdminDashboard } from '@/roles/admin/Dashboard'
import { AdminAppointments } from '@/roles/admin/Appointments'
import { CategoryManagement } from '@/roles/admin/CategoryManagement'
import { PostManagement } from '@/roles/admin/PostManagement'
import { ClientHome } from '@/roles/client/Home'
import { ClientBookAppointment } from '@/roles/client/BookAppointment'
import { ClientMyAppointments } from '@/roles/client/MyAppointments'

export function AppRoutes() {
  const { isAuthenticated, user } = useAuth()

  return (
    <Routes>
      {/* Public routes */}
      <Route path="/login" element={isAuthenticated ? <Navigate to={user?.role === 'admin' ? '/admin' : '/'} replace /> : <Login />} />
      <Route path="/register" element={isAuthenticated ? <Navigate to="/" replace /> : <Register />} />
      
      {/* Home route - shows PublicHome for non-auth, ClientHome with layout for authenticated clients */}
      <Route path="/" element={<AuthAwareHome />}>
        <Route index element={<ClientHome />} />
      </Route>

      {/* Protected client routes */}
      <Route
        element={
          <ProtectedRoute requiredRole="client">
            <ClientLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/client/book" element={<ClientBookAppointment />} />
        <Route path="/client/appointments" element={<ClientMyAppointments />} />
      </Route>

      {/* Protected admin routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="appointments" element={<AdminAppointments />} />
        <Route path="categories" element={<CategoryManagement />} />
        <Route path="posts" element={<PostManagement />} />
      </Route>

      {/* Default redirect */}
      <Route path="*" element={<Navigate to={isAuthenticated ? (user?.role === 'admin' ? '/admin' : '/') : '/'} replace />} />
    </Routes>
  )
}


