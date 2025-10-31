import React, { createContext, useContext, useState, useEffect } from 'react'

type Role = 'admin' | 'client'

type User = {
  email: string
  role: Role
}

type AuthContextValue = {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<boolean>
  register: (email: string, password: string, name: string) => Promise<boolean>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

const ADMIN_EMAIL = 'admin@gmail.com'
const ADMIN_PASSWORD = 'admin123'

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    // Load from localStorage on mount
    const stored = localStorage.getItem('auth_user')
    if (stored) {
      try {
        setUser(JSON.parse(stored))
      } catch {
        localStorage.removeItem('auth_user')
      }
    }
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    // Admin login
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      const adminUser: User = { email: ADMIN_EMAIL, role: 'admin' }
      setUser(adminUser)
      localStorage.setItem('auth_user', JSON.stringify(adminUser))
      return true
    }

    // Client login - check if registered
    const clients = JSON.parse(localStorage.getItem('registered_clients') || '[]')
    const client = clients.find((c: any) => c.email === email && c.password === password)
    if (client) {
      const clientUser: User = { email: client.email, role: 'client' }
      setUser(clientUser)
      localStorage.setItem('auth_user', JSON.stringify(clientUser))
      return true
    }

    return false
  }

  const register = async (email: string, password: string, name: string): Promise<boolean> => {
    // Only clients can register
    const clients = JSON.parse(localStorage.getItem('registered_clients') || '[]')
    
    // Check if email already exists
    if (clients.some((c: any) => c.email === email)) {
      return false
    }

    // Add new client
    clients.push({ email, password, name })
    localStorage.setItem('registered_clients', JSON.stringify(clients))

    // Auto login after registration
    const clientUser: User = { email, role: 'client' }
    setUser(clientUser)
    localStorage.setItem('auth_user', JSON.stringify(clientUser))
    return true
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('auth_user')
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

