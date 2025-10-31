import React, { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './AuthContext'

export type Appointment = {
  id: string
  patientName: string
  patientEmail: string
  categoryId: string
  categoryName: string
  test: string
  date: string
  status: 'requested' | 'scheduled' | 'completed' | 'cancelled'
  createdAt: string
  updatedAt: string
}

type AppointmentContextValue = {
  appointments: Appointment[]
  addAppointment: (patientName: string, categoryId: string, categoryName: string, test: string, date: string) => void
  updateAppointment: (id: string, updates: Partial<Appointment>) => void
  deleteAppointment: (id: string) => void
  getAppointment: (id: string) => Appointment | undefined
  getClientAppointments: (email: string) => Appointment[]
}

const AppointmentContext = createContext<AppointmentContextValue | undefined>(undefined)

const STORAGE_KEY = 'lab_appointments'

// Seed data for appointments
const getSeedAppointments = (): Appointment[] => {
  const futureDate1 = new Date(Date.now() + 86400000 * 3).toISOString() // 3 days from now
  const futureDate2 = new Date(Date.now() + 86400000 * 5).toISOString() // 5 days from now
  const pastDate1 = new Date(Date.now() - 86400000 * 2).toISOString() // 2 days ago
  const pastDate2 = new Date(Date.now() - 86400000 * 7).toISOString() // 7 days ago
  
  return [
    {
      id: 'A-1001',
      patientName: 'Alice Johnson',
      patientEmail: 'alice@example.com',
      categoryId: 'cat-1',
      categoryName: 'Blood Tests',
      test: 'Complete Blood Count (CBC)',
      date: futureDate1,
      status: 'scheduled',
      createdAt: pastDate1,
      updatedAt: pastDate1,
    },
    {
      id: 'A-1002',
      patientName: 'Bob Smith',
      patientEmail: 'bob@example.com',
      categoryId: 'cat-1',
      categoryName: 'Blood Tests',
      test: 'Lipid Profile',
      date: pastDate2,
      status: 'completed',
      createdAt: new Date(Date.now() - 86400000 * 10).toISOString(),
      updatedAt: pastDate2,
    },
    {
      id: 'A-1003',
      patientName: 'Carol White',
      patientEmail: 'carol@example.com',
      categoryId: 'cat-2',
      categoryName: 'Imaging & Radiology',
      test: 'MRI Scan',
      date: futureDate2,
      status: 'scheduled',
      createdAt: pastDate1,
      updatedAt: pastDate1,
    },
    {
      id: 'A-1004',
      patientName: 'David Brown',
      patientEmail: 'david@example.com',
      categoryId: 'cat-3',
      categoryName: 'Liver Function Tests',
      test: 'Complete Liver Panel',
      date: pastDate1,
      status: 'completed',
      createdAt: new Date(Date.now() - 86400000 * 8).toISOString(),
      updatedAt: pastDate1,
    },
    {
      id: 'A-1005',
      patientName: 'Emma Davis',
      patientEmail: 'emma@example.com',
      categoryId: 'cat-4',
      categoryName: 'Cardiac Tests',
      test: 'ECG and Stress Test',
      date: futureDate1,
      status: 'requested',
      createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
      updatedAt: new Date(Date.now() - 86400000 * 1).toISOString(),
    },
    {
      id: 'A-1006',
      patientName: 'Frank Miller',
      patientEmail: 'frank@example.com',
      categoryId: 'cat-5',
      categoryName: 'Hormone Tests',
      test: 'Thyroid Function Test',
      date: futureDate2,
      status: 'requested',
      createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      updatedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    },
  ]
}

export function AppointmentProvider({ children }: { children: React.ReactNode }) {
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const { user } = useAuth()

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        if (parsed.length > 0) {
          setAppointments(parsed)
          return
        }
      } catch {
        localStorage.removeItem(STORAGE_KEY)
      }
    }
    
    // Initialize with seed data if no data exists
    const seedData = getSeedAppointments()
    setAppointments(seedData)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedData))
  }, [])

  const saveAppointments = (newAppointments: Appointment[]) => {
    setAppointments(newAppointments)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newAppointments))
  }

  const addAppointment = (patientName: string, categoryId: string, categoryName: string, test: string, date: string) => {
    const now = new Date().toISOString()
    const newAppointment: Appointment = {
      id: `A-${Date.now()}`,
      patientName,
      patientEmail: user?.email || '',
      categoryId,
      categoryName,
      test,
      date,
      status: 'requested',
      createdAt: now,
      updatedAt: now,
    }
    saveAppointments([...appointments, newAppointment])
  }

  const updateAppointment = (id: string, updates: Partial<Appointment>) => {
    saveAppointments(
      appointments.map((apt) =>
        apt.id === id
          ? { ...apt, ...updates, updatedAt: new Date().toISOString() }
          : apt
      )
    )
  }

  const deleteAppointment = (id: string) => {
    saveAppointments(appointments.filter((apt) => apt.id !== id))
  }

  const getAppointment = (id: string) => {
    return appointments.find((apt) => apt.id === id)
  }

  const getClientAppointments = (email: string) => {
    return appointments.filter((apt) => apt.patientEmail === email)
  }

  return (
    <AppointmentContext.Provider
      value={{
        appointments,
        addAppointment,
        updateAppointment,
        deleteAppointment,
        getAppointment,
        getClientAppointments,
      }}
    >
      {children}
    </AppointmentContext.Provider>
  )
}

export function useAppointments() {
  const ctx = useContext(AppointmentContext)
  if (!ctx) throw new Error('useAppointments must be used within AppointmentProvider')
  return ctx
}
