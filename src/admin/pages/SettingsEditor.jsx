import { useState } from 'react'
import { useContent } from '../../context/ContentContext'
import { SectionCard, TextInput } from '../components/FormBits'
import {
  changeAdminPassword,
  getDefaultContent,
  isSupabaseConfigured,
  ADMIN_EMAIL,
  DEFAULT_ADMIN_PASSWORD,
} from '../../data/contentStore'

export default function SettingsEditor() {
  const { content, ready, resetToDefaults, updateContent, saveError } = useContent()
  const [newPass, setNewPass] = useState('')
  const [confirmPass, setConfirmPass] = useState('')
  const [msg, setMsg] = useState('')
  const [err, setErr] = useState('')

  if (!ready || !content) return <p className="admin-loading">Loading…</p>

  async function onChangePassword(e) {
    e.preventDefault()
    setMsg('')
    setErr('')
    if (newPass.length < 6) {
      setErr('New password must be at least 6 characters.')
      return
    }
    if (newPass !== confirmPass) {
      setErr('New passwords do not match.')
      return
    }
    try {
      await changeAdminPassword(newPass)
      setNewPass('')
      setConfirmPass('')
      setMsg('Password updated.')
    } catch (e) {
      setErr(e.message || 'Could not update password')
    }
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(content, null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `tk-wedding-stories-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  async function importJson(file) {
    if (!file) return
    setMsg('')
    setErr('')
    try {
      const text = await file.text()
      const data = JSON.parse(text)
      if (!data.site || !data.portfolio) {
        throw new Error('This file does not look like a TK Wedding Stories backup.')
      }
      await updateContent(() => ({ ...getDefaultContent(), ...data }))
      setMsg('Backup imported and saved to Supabase.')
    } catch (e) {
      setErr(e.message || 'Could not import file.')
    }
  }

  async function resetAll() {
    if (
      !confirm(
        'Reset ALL website content in Supabase to the original demo content?'
      )
    ) {
      return
    }
    try {
      await resetToDefaults()
      setMsg('Content reset to defaults and saved.')
    } catch (e) {
      setErr(e.message || 'Reset failed')
    }
  }

  return (
    <div className="admin-page">
      <header className="admin-page-head">
        <h1>Settings</h1>
        <p>Password, backup, and database status.</p>
      </header>

      <SectionCard title="Database status">
        {isSupabaseConfigured ? (
          <p className="admin-success" style={{ margin: 0 }}>
            Connected to Supabase. Login email: <code>{ADMIN_EMAIL}</code>
          </p>
        ) : (
          <p className="admin-error" style={{ margin: 0 }}>
            Supabase is not configured. See <code>SUPABASE.md</code>.
          </p>
        )}
        {saveError && <p className="admin-error">{saveError}</p>}
      </SectionCard>

      <SectionCard title="Change password">
        <p className="admin-hint">
          Default password was <code>{DEFAULT_ADMIN_PASSWORD}</code>
        </p>
        <form onSubmit={onChangePassword} className="admin-form-stack">
          <TextInput
            label="New password"
            type="password"
            value={newPass}
            onChange={setNewPass}
          />
          <TextInput
            label="Confirm new password"
            type="password"
            value={confirmPass}
            onChange={setConfirmPass}
          />
          <button type="submit" className="admin-btn admin-btn-primary">
            Update password
          </button>
        </form>
      </SectionCard>

      <SectionCard title="Backup & restore">
        <div className="admin-inline-actions" style={{ gap: '0.75rem', flexWrap: 'wrap' }}>
          <button type="button" className="admin-btn admin-btn-secondary" onClick={exportJson}>
            Download backup
          </button>
          <label className="admin-btn admin-btn-secondary" style={{ cursor: 'pointer' }}>
            Import backup
            <input
              type="file"
              accept="application/json,.json"
              hidden
              onChange={(e) => importJson(e.target.files?.[0])}
            />
          </label>
        </div>
      </SectionCard>

      <SectionCard title="Reset website content">
        <button type="button" className="admin-btn admin-btn-danger" onClick={resetAll}>
          Reset to original demo content
        </button>
      </SectionCard>

      {msg && <p className="admin-success">{msg}</p>}
      {err && <p className="admin-error">{err}</p>}
    </div>
  )
}
