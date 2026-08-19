import { useState, useEffect } from 'react'

export function Field({ label, hint, children }) {
  return (
    <div className="admin-field">
      {label && <label className="admin-label">{label}</label>}
      {hint && <p className="admin-hint">{hint}</p>}
      {children}
    </div>
  )
}

export function TextInput({ label, hint, value, onChange, type = 'text', placeholder, rows }) {
  return (
    <Field label={label} hint={hint}>
      {rows ? (
        <textarea
          className="admin-input admin-textarea"
          rows={rows}
          value={value ?? ''}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          type={type}
          className="admin-input"
          value={value ?? ''}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </Field>
  )
}

export function SectionCard({ title, description, children, actions }) {
  return (
    <section className="admin-card">
      <header className="admin-card-head">
        <div>
          <h2>{title}</h2>
          {description && <p>{description}</p>}
        </div>
        {actions && <div className="admin-card-actions">{actions}</div>}
      </header>
      <div className="admin-card-body">{children}</div>
    </section>
  )
}

export function SaveBar({ onSave, saving, savedFlash, dirty }) {
  return (
    <div className={`admin-savebar ${dirty ? 'is-dirty' : ''}`}>
      <span>
        {saving
          ? 'Saving…'
          : savedFlash
            ? 'Saved to Supabase — live on the website'
            : dirty
              ? 'You have unsaved changes'
              : 'All changes saved'}
      </span>
      <button
        type="button"
        className="admin-btn admin-btn-primary"
        disabled={saving || !dirty}
        onClick={onSave}
      >
        {saving ? 'Saving…' : 'Save changes'}
      </button>
    </div>
  )
}

export function useDraft(initial, ready = true) {
  const [draft, setDraftState] = useState(() => structuredClone(initial))
  const [dirty, setDirty] = useState(false)
  const [savedFlash, setSavedFlash] = useState(false)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    if (!ready || hydrated) return
    setDraftState(structuredClone(initial))
    setDirty(false)
    setHydrated(true)
    // Capture content once when store becomes ready
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, hydrated])

  function setField(path, value) {
    setDraftState((prev) => {
      const next = structuredClone(prev)
      const keys = path.split('.')
      let cur = next
      for (let i = 0; i < keys.length - 1; i++) {
        if (cur[keys[i]] == null || typeof cur[keys[i]] !== 'object') {
          cur[keys[i]] = {}
        }
        cur = cur[keys[i]]
      }
      cur[keys[keys.length - 1]] = value
      return next
    })
    setDirty(true)
  }

  function setDraft(value) {
    setDraftState(structuredClone(value))
    setDirty(true)
  }

  function markSaved() {
    setDirty(false)
    setSavedFlash(true)
    window.setTimeout(() => setSavedFlash(false), 2500)
  }

  function syncFrom(value) {
    setDraftState(structuredClone(value))
    setDirty(false)
  }

  return { draft, setDraft, setField, dirty, savedFlash, markSaved, syncFrom, setDirty }
}
