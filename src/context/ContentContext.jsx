import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import {
  loadContent,
  saveContent,
  getDefaultContent,
} from '../data/contentStore'

const ContentContext = createContext(null)

export function ContentProvider({ children }) {
  const [content, setContent] = useState(null)
  const [ready, setReady] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState(null)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      const data = await loadContent()
      if (!cancelled) {
        setContent(data)
        setReady(true)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  const persist = useCallback(async (next) => {
    setSaving(true)
    setSaveError(null)
    try {
      await saveContent(next)
      setContent(next)
    } catch (err) {
      const message = err?.message || 'Could not save changes'
      setSaveError(message)
      throw err
    } finally {
      setSaving(false)
    }
  }, [])

  const updateContent = useCallback(
    async (updater) => {
      const base = content || getDefaultContent()
      const next = typeof updater === 'function' ? updater(base) : { ...base, ...updater }
      await persist(next)
      return next
    },
    [content, persist]
  )

  const setSection = useCallback(
    async (key, value) => {
      await updateContent((prev) => ({ ...prev, [key]: value }))
    },
    [updateContent]
  )

  const resetToDefaults = useCallback(async () => {
    const defaults = getDefaultContent()
    await persist(defaults)
  }, [persist])

  const value = {
    content,
    ready,
    saving,
    saveError,
    updateContent,
    setSection,
    resetToDefaults,
    featuredHighlights: content?.portfolio?.slice(0, 8) || [],
  }

  return (
    <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
  )
}

export function useContent() {
  const ctx = useContext(ContentContext)
  if (!ctx) {
    throw new Error('useContent must be used within ContentProvider')
  }
  return ctx
}
