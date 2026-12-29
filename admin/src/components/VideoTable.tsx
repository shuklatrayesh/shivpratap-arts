import type { Video } from '../types/types'

interface VideoTableProps {
  videos: Video[]
  onEdit: (id: number) => void
  onDelete: (id: number) => void
}

function EditIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  )
}

function TrashIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <path d="M10 11v6" />
      <path d="M14 11v6" />
      <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
    </svg>
  )
}

export default function VideoTable({ videos, onEdit, onDelete }: VideoTableProps) {
  return (
    <div className="table-wrapper">
      <table className="admin-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Title</th>
            <th>Type</th>
            <th>Source</th>
            <th>Video URL</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {videos.length === 0 ? (
            <tr>
              <td colSpan={7}>
                <div className="empty-state">
                  <p>No videos yet.</p>
                </div>
              </td>
            </tr>
          ) : (
            videos.map((v, idx) => {
              const videoUrl = v.video_url || v.url || ''
              const source = v.video_source || (videoUrl.includes('cloudinary') ? 'cloudinary' : 'youtube')
              const dateStr = v.created_at || v.createdAt || ''

              return (
                <tr key={v.id}>
                  <td className="table-num">{idx + 1}</td>
                  <td className="table-name">{v.title}</td>
                  <td>
                    {v.type === 'landscape' ? (
                      <span className="video-type-badge-landscape">Landscape</span>
                    ) : (
                      <span className="video-type-badge-portrait">Portrait Reel</span>
                    )}
                  </td>
                  <td>
                    {source === 'youtube' ? (
                      <span className="badge" style={{ background: 'rgba(230, 33, 23, 0.1)', color: '#C41C11', fontWeight: 700, fontSize: '11px' }}>
                        YouTube
                      </span>
                    ) : (
                      <span className="badge" style={{ background: 'rgba(25, 118, 210, 0.12)', color: '#1565C0', fontWeight: 700, fontSize: '11px' }}>
                        Cloudinary
                      </span>
                    )}
                  </td>
                  <td>
                    {videoUrl ? (
                      <a
                        href={videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="video-url-cell"
                        title={videoUrl}
                        style={{ display: 'block', color: 'var(--spa-primary)', textDecoration: 'none' }}
                      >
                        {videoUrl.startsWith('blob:') ? 'Local preview file' : videoUrl}
                      </a>
                    ) : (
                      <span style={{ color: 'var(--spa-text-muted)', fontSize: '12px' }}>—</span>
                    )}
                  </td>
                  <td style={{ fontSize: '13px', color: 'var(--spa-text-muted)' }}>{dateStr}</td>
                  <td>
                    <div className="table-actions">
                      <button
                        className="btn-icon"
                        title="Edit"
                        onClick={() => onEdit(v.id)}
                      >
                        <EditIcon />
                      </button>
                      <button
                        className="btn-icon danger"
                        title="Delete"
                        onClick={() => onDelete(v.id)}
                      >
                        <TrashIcon />
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })
          )}
        </tbody>
      </table>
    </div>
  )
}

