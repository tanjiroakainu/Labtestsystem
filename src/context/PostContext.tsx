import React, { createContext, useContext, useState, useEffect } from 'react'

export type Post = {
  id: string
  title: string
  content: string
  categoryId: string
  createdAt: string
  updatedAt: string
}

type PostContextValue = {
  posts: Post[]
  addPost: (title: string, content: string, categoryId: string) => void
  updatePost: (id: string, title: string, content: string, categoryId: string) => void
  deletePost: (id: string) => void
  getPost: (id: string) => Post | undefined
  getPostsByCategory: (categoryId: string) => Post[]
}

const PostContext = createContext<PostContextValue | undefined>(undefined)

const STORAGE_KEY = 'lab_posts'

// Seed data for posts
const getSeedPosts = (): Post[] => {
  return [
    {
      id: 'post-1',
      title: 'New Advanced Blood Testing Equipment',
      content: 'We are excited to announce the installation of our latest state-of-the-art blood testing equipment. This new technology allows for faster results and more accurate diagnostics. All blood tests can now be completed with results available within 24-48 hours. We are committed to providing the best healthcare services to our patients.',
      categoryId: 'cat-1',
      createdAt: new Date(Date.now() - 86400000 * 2).toISOString(), // 2 days ago
      updatedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    },
    {
      id: 'post-2',
      title: 'Updated Hours for Holiday Season',
      content: 'Please note that our laboratory will have extended hours during the holiday season. We will be open from 7 AM to 8 PM Monday through Friday, and 8 AM to 4 PM on Saturdays. This ensures you can get your tests done at your convenience. Book your appointments early to avoid long wait times.',
      categoryId: 'cat-1',
      createdAt: new Date(Date.now() - 86400000 * 5).toISOString(), // 5 days ago
      updatedAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    },
    {
      id: 'post-3',
      title: 'MRI and CT Scan Services Now Available',
      content: 'We are pleased to inform you that our new MRI and CT scan services are now fully operational. Our advanced imaging department offers high-resolution scans with experienced radiologists on staff. These services are available by appointment. Contact us today to schedule your imaging study.',
      categoryId: 'cat-2',
      createdAt: new Date(Date.now() - 86400000 * 7).toISOString(), // 7 days ago
      updatedAt: new Date(Date.now() - 86400000 * 7).toISOString(),
    },
    {
      id: 'post-4',
      title: 'Importance of Regular Liver Function Tests',
      content: 'Regular liver function tests are essential for maintaining good health. Our comprehensive liver panel includes ALT, AST, bilirubin, and albumin tests. These tests help detect liver disease early and monitor treatment effectiveness. We recommend annual liver function tests for adults, especially those with risk factors.',
      categoryId: 'cat-3',
      createdAt: new Date(Date.now() - 86400000 * 10).toISOString(), // 10 days ago
      updatedAt: new Date(Date.now() - 86400000 * 10).toISOString(),
    },
    {
      id: 'post-5',
      title: 'Cardiac Health Awareness Month',
      content: 'This month, we are focusing on cardiac health. Our laboratory offers comprehensive cardiac testing including ECG, stress tests, and cardiac enzyme panels. Early detection of heart conditions can save lives. Book your cardiac assessment today and take a proactive approach to your heart health.',
      categoryId: 'cat-4',
      createdAt: new Date(Date.now() - 86400000 * 3).toISOString(), // 3 days ago
      updatedAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    },
  ]
}

export function PostProvider({ children }: { children: React.ReactNode }) {
  const [posts, setPosts] = useState<Post[]>([])

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        if (parsed.length > 0) {
          setPosts(parsed)
          return
        }
      } catch {
        localStorage.removeItem(STORAGE_KEY)
      }
    }
    
    // Initialize with seed data if no data exists
    const seedData = getSeedPosts()
    setPosts(seedData)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedData))
  }, [])

  const savePosts = (newPosts: Post[]) => {
    setPosts(newPosts)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newPosts))
  }

  const addPost = (title: string, content: string, categoryId: string) => {
    const now = new Date().toISOString()
    const newPost: Post = {
      id: Date.now().toString(),
      title,
      content,
      categoryId,
      createdAt: now,
      updatedAt: now,
    }
    savePosts([...posts, newPost])
  }

  const updatePost = (id: string, title: string, content: string, categoryId: string) => {
    savePosts(
      posts.map((post) =>
        post.id === id
          ? { ...post, title, content, categoryId, updatedAt: new Date().toISOString() }
          : post
      )
    )
  }

  const deletePost = (id: string) => {
    savePosts(posts.filter((post) => post.id !== id))
  }

  const getPost = (id: string) => {
    return posts.find((post) => post.id === id)
  }

  const getPostsByCategory = (categoryId: string) => {
    return posts.filter((post) => post.categoryId === categoryId)
  }

  return (
    <PostContext.Provider
      value={{
        posts,
        addPost,
        updatePost,
        deletePost,
        getPost,
        getPostsByCategory,
      }}
    >
      {children}
    </PostContext.Provider>
  )
}

export function usePosts() {
  const ctx = useContext(PostContext)
  if (!ctx) throw new Error('usePosts must be used within PostProvider')
  return ctx
}
