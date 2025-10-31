import { useState } from 'react'
import { usePosts } from '@/context/PostContext'
import { useCategories } from '@/context/CategoryContext'

export function PostManagement() {
  const { posts, addPost, updatePost, deletePost } = usePosts()
  const { categories } = useCategories()
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [categoryId, setCategoryId] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !categoryId) return

    if (editingId) {
      updatePost(editingId, title, content, categoryId)
    } else {
      addPost(title, content, categoryId)
    }

    resetForm()
  }

  const resetForm = () => {
    setTitle('')
    setContent('')
    setCategoryId('')
    setEditingId(null)
    setShowForm(false)
  }

  const handleEdit = (post: typeof posts[0]) => {
    setTitle(post.title)
    setContent(post.content)
    setCategoryId(post.categoryId)
    setEditingId(post.id)
    setShowForm(true)
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this post?')) {
      deletePost(id)
    }
  }

  const getCategoryName = (categoryId: string) => {
    return categories.find(c => c.id === categoryId)?.name || 'Unknown Category'
  }

  return (
    <div className="fade-in">
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '2rem',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div>
          <h2 className="heading-2">Post Management</h2>
          <p className="text-large" style={{ maxWidth: '600px' }}>
            Create and manage posts that will be visible to clients. Posts must be assigned to a category.
          </p>
        </div>
        <button 
          className="button" 
          onClick={() => {
            resetForm()
            setShowForm(true)
          }}
          disabled={categories.length === 0}
        >
          + Add Post
        </button>
      </div>

      {categories.length === 0 && (
        <div className="card" style={{ 
          marginBottom: '2rem',
          background: 'rgba(245, 158, 11, 0.1)',
          borderColor: 'rgba(245, 158, 11, 0.3)'
        }}>
          <p style={{ color: 'var(--warning)', margin: 0 }}>
            <strong>⚠️ Warning:</strong> You must create at least one category before creating posts. 
            Go to Category Management to create categories first.
          </p>
        </div>
      )}

      {showForm && (
        <div className="card" style={{ marginBottom: '2rem' }}>
          <h3 className="heading-3" style={{ marginBottom: '1.5rem' }}>
            {editingId ? 'Edit Post' : 'Create New Post'}
          </h3>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <label style={{ 
                display: 'block', 
                marginBottom: '0.75rem', 
                color: 'var(--text-secondary)',
                fontWeight: 600,
                fontSize: '0.95rem'
              }}>
                Post Title *
              </label>
              <input
                type="text"
                placeholder="Enter post title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="input"
              />
            </div>

            <div>
              <label style={{ 
                display: 'block', 
                marginBottom: '0.75rem', 
                color: 'var(--text-secondary)',
                fontWeight: 600,
                fontSize: '0.95rem'
              }}>
                Category *
              </label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                required
                className="select"
              >
                <option value="">Select a category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ 
                display: 'block', 
                marginBottom: '0.75rem', 
                color: 'var(--text-secondary)',
                fontWeight: 600,
                fontSize: '0.95rem'
              }}>
                Content *
              </label>
              <textarea
                placeholder="Write your post content here..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
                className="input"
                rows={8}
                style={{ resize: 'vertical', fontFamily: 'inherit' }}
              />
            </div>

            <div className="row">
              <button type="submit" className="button" style={{ flex: 1 }}>
                {editingId ? 'Update Post' : 'Create Post'}
              </button>
              <button 
                type="button" 
                className="button button-secondary" 
                onClick={resetForm}
                style={{ flex: 1 }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="card" style={{ overflowX: 'auto' }}>
        {posts.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📝</div>
            <h3 className="heading-3">No Posts Yet</h3>
            <p className="muted">Create your first post to get started.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {posts.map((post) => (
              <div 
                key={post.id} 
                style={{ 
                  padding: '1.5rem',
                  background: 'rgba(37, 99, 235, 0.05)',
                  borderRadius: '12px',
                  border: '1px solid var(--border)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem', flexWrap: 'wrap', gap: '1rem' }}>
                  <div style={{ flex: 1 }}>
                    <h3 className="heading-3" style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>
                      {post.title}
                    </h3>
                    <span className="badge badge-info" style={{ marginBottom: '0.5rem', display: 'inline-block' }}>
                      {getCategoryName(post.categoryId)}
                    </span>
                  </div>
                  <div className="row" style={{ gap: '0.5rem' }}>
                    <button 
                      className="button button-secondary"
                      onClick={() => handleEdit(post)}
                      style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
                    >
                      Edit
                    </button>
                    <button 
                      className="button button-secondary"
                      onClick={() => handleDelete(post.id)}
                      style={{ 
                        padding: '0.5rem 1rem', 
                        fontSize: '0.9rem',
                        background: 'rgba(239, 68, 68, 0.1)',
                        borderColor: 'rgba(239, 68, 68, 0.3)',
                        color: 'var(--error)'
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem', lineHeight: 1.6 }}>
                  {content.length > 200 ? `${post.content.substring(0, 200)}...` : post.content}
                </p>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>
                  Created: {new Date(post.createdAt).toLocaleDateString()} | 
                  Updated: {new Date(post.updatedAt).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

