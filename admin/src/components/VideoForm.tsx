import { useState, useRef } from 'react'
import type { Video } from '../types/types'

interface VideoFormProps {
  initial?: Video
  onSave: (data: Omit<Video, 'id' | 'createdAt' | 'created_at'>) => void
  onCancel: () => void
}

function getYouTubeEmbedUrl(url: string): string | null {
  if (!url) return null
  const regExp = /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  const match = url.match(regExp)
  return match && match[1] ? `https://www.youtube.com/embed/${match[1]}` : null
}

export default function VideoForm({ initial, onSave, onCancel }: VideoFormProps) {
  const [title, setTitle] = useState(initial?.title ?? '')
  const [description, setDescription] = useState(initial?.description ?? '')
  const [type, setType] = useState<'landscape' | 'portrait'>(initial?.type ?? 'landscape')

  // Input method mode: 'upload' or 'link'
  const initialUrl = initial?.video_url ?? initial?.url ?? ''
  const isInitialBlob = initialUrl.startsWith('blob:')
  const [inputMode, setInputMode] = useState<'upload' | 'link'>(isInitialBlob ? 'upload' : 'link')

  // Upload state
  const [uploadedFileUrl, setUploadedFileUrl] = useState(isInitialBlob ? initialUrl : '')
  const [uploadedFileName, setUploadedFileName] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Link state
  const [linkUrl, setLinkUrl] = useState(!isInitialBlob ? initialUrl : '')
  const [videoSource, setVideoSource] = useState<'youtube' | 'cloudinary'>(
    initial?.video_source ?? (initialUrl.includes('cloudinary') ? 'cloudinary' : 'youtube')
  )

  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const objectUrl = URL.createObjectURL(file)
    setUploadedFileUrl(objectUrl)
    setUploadedFileName(file.name)
    setVideoSource('cloudinary')
    setErrors(prev => ({ ...prev, video: '' }))
  }

  const handleLinkUrlChange = (val: string) => {
    setLinkUrl(val)
    setErrors(prev => ({ ...prev, video: '' }))
    // Auto-detect source
    if (val.includes('youtube.com') || val.includes('youtu.be')) {
      setVideoSource('youtube')
    } else if (val.includes('cloudinary.com') || val.endsWith('.mp4') || val.endsWith('.webm')) {
      setVideoSource('cloudinary')
    }
  }

  const validate = () => {
    const errs: Record<string, string> = {}
    if (!title.trim()) errs.title = 'Title is required'

    const activeUrl = inputMode === 'upload' ? uploadedFileUrl : linkUrl.trim()
    if (!activeUrl) {
      errs.video = inputMode === 'upload' ? 'Please select a video file' : 'Video URL is required'
    }

    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    const finalVideoUrl = inputMode === 'upload' ? uploadedFileUrl : linkUrl.trim()
    const finalSource: 'youtube' | 'cloudinary' = inputMode === 'upload' ? 'cloudinary' : videoSource

    onSave({
      title: title.trim(),
      description: description.trim(),
      video_url: finalVideoUrl,
      url: finalVideoUrl,
      video_source: finalSource,
      type,
    })
  }

  const activeVideoUrl = inputMode === 'upload' ? uploadedFileUrl : linkUrl.trim()
  const activeSource = inputMode === 'upload' ? 'cloudinary' : videoSource
  const embedUrl = activeSource === 'youtube' ? getYouTubeEmbedUrl(activeVideoUrl) : null

  return (
    <form onSubmit={handleSubmit}>
      <div className="video-form-panel">
        <h3 className="video-form-panel-title">
          {initial ? 'Edit Blog / Video' : 'Add New Blog / Video'}
        </h3>

        <div className="form-grid">
          <div className="form-group form-grid-full">
            <label className="form-label">Title *</label>
            <input
              type="text"
              className="form-input"
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Enter blog/video title"
            />
            {errors.title && <span style={{ color: 'var(--spa-danger)', fontSize: '12px' }}>{errors.title}</span>}
          </div>

          <div className="form-group form-grid-full">
            <label className="form-label">Description</label>
            <textarea
              className="form-textarea"
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Short description of the blog or video"
              style={{ minHeight: '70px' }}
            />
          </div>

          {/* Video Type (Landscape vs Portrait Reel) */}
          <div className="form-group form-grid-full">
            <label className="form-label">Video Type</label>
            <div className="radio-group">
              <label className="radio-label">
                <input
                  type="radio"
                  name="videoType"
                  value="landscape"
                  checked={type === 'landscape'}
                  onChange={() => setType('landscape')}
                />
                Landscape Video (16:9)
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="videoType"
                  value="portrait"
                  checked={type === 'portrait'}
                  onChange={() => setType('portrait')}
                />
                Portrait Reel (9:16)
              </label>
            </div>
          </div>

          {/* Video Input Mode Choice: Upload Video vs Video Link */}
          <div className="form-group form-grid-full">
            <label className="form-label">Video Source Method</label>
            <div style={{ display: 'flex', gap: '10px', marginTop: '4px' }}>
              <button
                type="button"
                className={`btn ${inputMode === 'upload' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
                onClick={() => setInputMode('upload')}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
                Option A: Upload Video File
              </button>

              <button
                type="button"
                className={`btn ${inputMode === 'link' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
                onClick={() => setInputMode('link')}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                </svg>
                Option B: Paste Video Link
              </button>
            </div>
          </div>

          {/* Option A: Upload Video File */}
          {inputMode === 'upload' && (
            <div className="form-group form-grid-full" style={{ background: '#fafafa', border: '1px solid var(--spa-border)', borderRadius: '8px', padding: '16px' }}>
              <label className="form-label" style={{ marginBottom: '8px' }}>Select Video File from Computer</label>
              <input
                ref={fileInputRef}
                type="file"
                accept="video/*"
                style={{ display: 'none' }}
                onChange={handleFileChange}
              />
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => fileInputRef.current?.click()}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="23 7 16 12 23 17 23 7" />
                    <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
                  </svg>
                  {uploadedFileName ? 'Change Video File' : 'Choose Video File'}
                </button>
                {uploadedFileName ? (
                  <span style={{ fontSize: '13px', color: 'var(--spa-text)', fontWeight: 600 }}>
                    Selected: {uploadedFileName}
                  </span>
                ) : (
                  <span style={{ fontSize: '13px', color: 'var(--spa-text-muted)' }}>
                    MP4, WebM, MOV supported (Prepared for Cloudinary upload)
                  </span>
                )}
              </div>
              <div style={{ marginTop: '8px', fontSize: '12px', color: 'var(--spa-gold)', fontWeight: 500 }}>
                ✓ Source will automatically be saved as <strong>Cloudinary</strong>
              </div>
            </div>
          )}

          {/* Option B: Video Link */}
          {inputMode === 'link' && (
            <div className="form-group form-grid-full" style={{ background: '#fafafa', border: '1px solid var(--spa-border)', borderRadius: '8px', padding: '16px' }}>
              <label className="form-label" style={{ marginBottom: '8px' }}>Video Link URL *</label>
              <input
                type="text"
                className="form-input"
                value={linkUrl}
                onChange={e => handleLinkUrlChange(e.target.value)}
                placeholder="e.g. https://www.youtube.com/watch?v=... or https://res.cloudinary.com/..."
                style={{ background: '#fff', marginBottom: '10px' }}
              />

              {/* Video Source Selection */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--spa-text-muted)', textTransform: 'uppercase' }}>Video Source:</span>
                <label className="radio-label" style={{ fontSize: '13px' }}>
                  <input
                    type="radio"
                    name="videoSource"
                    value="youtube"
                    checked={videoSource === 'youtube'}
                    onChange={() => setVideoSource('youtube')}
                  />
                  YouTube (Embed Player)
                </label>
                <label className="radio-label" style={{ fontSize: '13px' }}>
                  <input
                    type="radio"
                    name="videoSource"
                    value="cloudinary"
                    checked={videoSource === 'cloudinary'}
                    onChange={() => setVideoSource('cloudinary')}
                  />
                  Cloudinary / Direct Video URL (HTML5 Player)
                </label>
              </div>
            </div>
          )}

          {errors.video && (
            <div className="form-grid-full">
              <span style={{ color: 'var(--spa-danger)', fontSize: '12px' }}>{errors.video}</span>
            </div>
          )}

          {/* Live Preview Area */}
          {activeVideoUrl && (
            <div className="form-group form-grid-full">
              <label className="form-label" style={{ marginBottom: '6px' }}>Live Video Preview</label>
              <div style={{
                background: '#150A01',
                borderRadius: '8px',
                padding: '12px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                maxWidth: type === 'portrait' ? '280px' : '520px',
                margin: '0 auto',
              }}>
                {activeSource === 'youtube' && embedUrl ? (
                  <iframe
                    src={embedUrl}
                    title="YouTube video preview"
                    style={{
                      width: '100%',
                      aspectRatio: type === 'portrait' ? '9/16' : '16/9',
                      borderRadius: '6px',
                      border: 'none',
                    }}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : activeSource === 'cloudinary' ? (
                  <video
                    src={activeVideoUrl}
                    controls
                    playsInline
                    style={{
                      width: '100%',
                      aspectRatio: type === 'portrait' ? '9/16' : '16/9',
                      borderRadius: '6px',
                      maxHeight: '360px',
                      backgroundColor: '#000',
                    }}
                  />
                ) : (
                  <div style={{ padding: '20px', color: 'rgba(255,255,255,0.7)', fontSize: '13px', textAlign: 'center' }}>
                    Preview will appear when a valid video URL or file is selected.
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {initial ? 'Save Changes' : 'Add Video'}
          </button>
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </div>
    </form>
  )
}

