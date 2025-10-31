import { AppRoutes } from './routes/AppRoutes'
import { AuthProvider } from './context/AuthContext'
import { CategoryProvider } from './context/CategoryContext'
import { PostProvider } from './context/PostContext'
import { AppointmentProvider } from './context/AppointmentContext'
import { Footer } from './components/Footer'

function AppShell() {
  return (
    <>
      <div className="container" style={{ minHeight: 'calc(100vh - 200px)', paddingTop: '2rem', paddingBottom: '2rem' }}>
        <AppRoutes />
      </div>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <CategoryProvider>
        <PostProvider>
          <AppointmentProvider>
            <AppShell />
          </AppointmentProvider>
        </PostProvider>
      </CategoryProvider>
    </AuthProvider>
  )
}


