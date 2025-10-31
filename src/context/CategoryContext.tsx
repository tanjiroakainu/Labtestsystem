import React, { createContext, useContext, useState, useEffect } from 'react'

export type Category = {
  id: string
  name: string
  description: string
  photo: string | null
  createdAt: string
}

type CategoryContextValue = {
  categories: Category[]
  addCategory: (name: string, description: string, photo: string | null) => void
  updateCategory: (id: string, name: string, description: string, photo: string | null) => void
  deleteCategory: (id: string) => void
  getCategory: (id: string) => Category | undefined
}

const CategoryContext = createContext<CategoryContextValue | undefined>(undefined)

const STORAGE_KEY = 'lab_categories'

// Helper function to create colored placeholder image
const createPlaceholderImage = (color: string, text: string) => {
  const svg = `<svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="${color}"/>
    <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="24" fill="white" text-anchor="middle" dominant-baseline="middle">${text}</text>
  </svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

// Seed data for categories
const getSeedCategories = (): Category[] => {
  const now = new Date().toISOString()
  return [
    {
      id: 'cat-1',
      name: 'Blood Tests',
      description: 'Comprehensive blood analysis including Complete Blood Count (CBC), Blood Glucose, and Lipid Profile tests.',
      photo: createPlaceholderImage('#ef4444', '🩸 Blood Tests'),
      createdAt: now,
    },
    {
      id: 'cat-2',
      name: 'Imaging & Radiology',
      description: 'Advanced imaging services including X-rays, MRI, CT scans, and ultrasound examinations.',
      photo: createPlaceholderImage('#3b82f6', '📸 Imaging'),
      createdAt: now,
    },
    {
      id: 'cat-3',
      name: 'Liver Function Tests',
      description: 'Complete liver function panel to assess liver health and detect liver diseases or damage.',
      photo: createPlaceholderImage('#10b981', '🔬 Liver Tests'),
      createdAt: now,
    },
    {
      id: 'cat-4',
      name: 'Cardiac Tests',
      description: 'Heart health assessments including ECG, stress tests, and cardiac enzyme tests.',
      photo: createPlaceholderImage('#f59e0b', '❤️ Cardiac'),
      createdAt: now,
    },
    {
      id: 'cat-5',
      name: 'Hormone Tests',
      description: 'Thyroid function, hormone levels, and endocrine system assessments.',
      photo: createPlaceholderImage('#8b5cf6', '⚗️ Hormones'),
      createdAt: now,
    },
  ]
}

export function CategoryProvider({ children }: { children: React.ReactNode }) {
  const [categories, setCategories] = useState<Category[]>([])

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        if (parsed.length > 0) {
          setCategories(parsed)
          return
        }
      } catch {
        localStorage.removeItem(STORAGE_KEY)
      }
    }
    
    // Initialize with seed data if no data exists
    const seedData = getSeedCategories()
    setCategories(seedData)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedData))
  }, [])

  const saveCategories = (newCategories: Category[]) => {
    setCategories(newCategories)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newCategories))
  }

  const addCategory = (name: string, description: string, photo: string | null) => {
    const newCategory: Category = {
      id: Date.now().toString(),
      name,
      description,
      photo,
      createdAt: new Date().toISOString(),
    }
    saveCategories([...categories, newCategory])
  }

  const updateCategory = (id: string, name: string, description: string, photo: string | null) => {
    saveCategories(
      categories.map((cat) =>
        cat.id === id ? { ...cat, name, description, photo } : cat
      )
    )
  }

  const deleteCategory = (id: string) => {
    saveCategories(categories.filter((cat) => cat.id !== id))
  }

  const getCategory = (id: string) => {
    return categories.find((cat) => cat.id === id)
  }

  return (
    <CategoryContext.Provider
      value={{
        categories,
        addCategory,
        updateCategory,
        deleteCategory,
        getCategory,
      }}
    >
      {children}
    </CategoryContext.Provider>
  )
}

export function useCategories() {
  const ctx = useContext(CategoryContext)
  if (!ctx) throw new Error('useCategories must be used within CategoryProvider')
  return ctx
}
