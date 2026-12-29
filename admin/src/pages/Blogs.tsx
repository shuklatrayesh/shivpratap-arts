import { useState } from 'react'
import { useAdmin } from '../context/AdminContext'
import VideoTable from '../components/VideoTable'
import VideoForm from '../components/VideoForm'
import ConfirmDialog from '../components/ConfirmDialog'
import type { Video } from '../types/types'

export default function Blogs() {
  const { videos, addVideo, updateVideo, deleteVideo } = useAdmin()
  const [showForm, setShowForm] = useState(false)
  const [editingVideo, setEditingVideo] = useState<Video | null>(null)
  const [deleteId, setDeleteId] = useState<number | null>(null)

  const videoToDelete = deleteId !== null ? videos.find(v => v.id === deleteId) : null

  const handleEdit = (id: number) => {
    const v = videos.find(v => v.id === id)
    if (v) { setEditingVideo(v); setShowForm(true) }
  }

  const handleSave = (data: Omit<Video, 'id' | 'createdAt' | 'created_at'>) => {
    if (editingVideo) { updateVideo(editingVideo.id, data) } else { addVideo(data) }
    setShowForm(false)
    setEditingVideo(null)
  }

  const handleCancel = () => { setShowForm(false); setEditingVideo(null) }
  const handleAddNew = () => { setEditingVideo(null); setShowForm(true) }
  const handleConfirmDelete = () => {
    if (deleteId !== null) { deleteVideo(deleteId); setDeleteId(null) }
  }

  const reels = videos.filter(v => v.type === 'portrait').length

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Blogs</h2>
          <p className="page-subtitle">
            {videos.length} blog post{videos.length !== 1 ? 's' : ''} total
            {reels > 0 && <span style={{ marginLeft: 10, color: 'var(--spa-gold)', fontWeight: 700 }}>· {reels} reel{reels !== 1 ? 's' : ''}</span>}
          </p>
        </div>
        {!showForm && (
          <button className="btn btn-primary" onClick={handleAddNew}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Add Blog
          </button>
        )}
      </div>

      {showForm && (
        <VideoForm
          initial={editingVideo ?? undefined}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}

      <VideoTable
        videos={videos}
        onEdit={handleEdit}
        onDelete={id => setDeleteId(id)}
      />

      <ConfirmDialog
        isOpen={deleteId !== null}
        title="Delete Blog Post"
        message={`Are you sure you want to delete "${videoToDelete?.title}"? This action cannot be undone.`}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteId(null)}
        danger
      />
    </div>
  )
}
