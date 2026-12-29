import { useState } from 'react'
import { useAdmin } from '../context/AdminContext'

export default function Settings() {
  const { settings, updateSettings } = useAdmin()
  const [editing, setEditing] = useState(false)
  const [whatsapp, setWhatsapp] = useState(settings.whatsapp)
  const [saved, setSaved] = useState(false)

  const handleEdit = () => {
    setWhatsapp(settings.whatsapp)
    setEditing(true)
    setSaved(false)
  }

  const handleSave = () => {
    updateSettings({ whatsapp: whatsapp.trim() })
    setEditing(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const handleCancel = () => {
    setWhatsapp(settings.whatsapp)
    setEditing(false)
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Settings</h2>
          <p className="page-subtitle">Manage your store settings</p>
        </div>
      </div>

      <div className="settings-section">
        <h3 className="settings-section-title">Contact Settings</h3>

        <div className="form-group" style={{ marginBottom: '16px' }}>
          <label className="form-label">WhatsApp Number</label>
          <p style={{ fontSize: '13px', color: 'var(--spa-text-muted)', margin: '0 0 10px' }}>
            This number is used for the "Order on WhatsApp" button on the storefront.
          </p>

          {editing ? (
            <div className="settings-edit-row">
              <input
                type="text"
                className="settings-value"
                value={whatsapp}
                onChange={e => setWhatsapp(e.target.value)}
                placeholder="+91 XXXXX XXXXX"
                autoFocus
              />
              <button type="button" className="btn btn-primary btn-sm" onClick={handleSave}>
                Save
              </button>
              <button type="button" className="btn btn-secondary btn-sm" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          ) : (
            <div className="settings-display-row">
              <span className="settings-display-value">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--spa-gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.63 3.4 2 2 0 0 1 3.6 1.24h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6 6l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16z" />
                </svg>
                {settings.whatsapp || <em style={{ color: 'var(--spa-text-muted)', fontSize: '13px' }}>No number set</em>}
              </span>
              <button type="button" className="btn btn-secondary btn-sm settings-edit-btn" onClick={handleEdit}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
                Edit
              </button>
            </div>
          )}

          {saved && (
            <div className="settings-toast">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              WhatsApp number updated successfully!
            </div>
          )}
        </div>
      </div>

      <div className="settings-section">
        <h3 className="settings-section-title">Admin Credentials</h3>
        <p style={{ fontSize: '14px', color: 'var(--spa-text-muted)', margin: '0 0 8px' }}>
          Current username: <strong>admin</strong>
        </p>
        <p style={{ fontSize: '14px', color: 'var(--spa-text-muted)', margin: 0 }}>
          Password changes are managed via the application configuration.
        </p>
      </div>
    </div>
  )
}
