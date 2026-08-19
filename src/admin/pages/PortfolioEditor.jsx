import { useContent } from '../../context/ContentContext'
import { SectionCard, TextInput, SaveBar, useDraft, Field } from '../components/FormBits'
import MediaUploader, { MultiImageUploader } from '../components/MediaUploader'

const CATEGORY_OPTIONS = [
  { id: 'wedding', label: 'Wedding' },
  { id: 'pre-wedding', label: 'Pre-Wedding' },
  { id: 'destination', label: 'Destination' },
  { id: 'candid', label: 'Candid' },
]

export default function PortfolioEditor() {
  const { content, ready, saving, updateContent } = useContent()
  const seed = content
    ? { portfolio: content.portfolio, pageCopy: content.pageCopy.portfolio }
    : { portfolio: [], pageCopy: {} }
  const { draft, setDraft, dirty, savedFlash, markSaved, setField } = useDraft(
    seed,
    ready && !!content
  )

  if (!ready || !content) return <p className="admin-loading">Loading…</p>

  async function save() {
    await updateContent((prev) => ({
      ...prev,
      portfolio: draft.portfolio,
      pageCopy: { ...prev.pageCopy, portfolio: draft.pageCopy },
    }))
    markSaved()
  }

  function updateItem(i, key, value) {
    const next = structuredClone(draft.portfolio)
    next[i] = { ...next[i], [key]: value }
    if (key === 'src') {
      next[i].srcSet = undefined
    }
    setDraft({ ...draft, portfolio: next })
  }

  function addPhotos(urls) {
    const startId = Date.now()
    const items = urls.map((src, i) => ({
      id: startId + i,
      src,
      alt: `Wedding photo ${draft.portfolio.length + i + 1}`,
      category: 'wedding',
      tall: false,
    }))
    setDraft({ ...draft, portfolio: [...draft.portfolio, ...items] })
  }

  function removeItem(i) {
    setDraft({
      ...draft,
      portfolio: draft.portfolio.filter((_, idx) => idx !== i),
    })
  }

  function moveItem(i, dir) {
    const j = i + dir
    if (j < 0 || j >= draft.portfolio.length) return
    const next = structuredClone(draft.portfolio)
    ;[next[i], next[j]] = [next[j], next[i]]
    setDraft({ ...draft, portfolio: next })
  }

  return (
    <div className="admin-page">
      <header className="admin-page-head">
        <h1>Portfolio gallery</h1>
        <p>
          Photos on the Portfolio page (and the “Featured frames” row on Home). Upload any common
          photo format — JPG, PNG, WebP, GIF, AVIF, BMP, HEIC.
        </p>
      </header>

      <SectionCard title="Page title & description">
        <TextInput
          label="Small label"
          value={draft.pageCopy.label}
          onChange={(v) => setField('pageCopy.label', v)}
        />
        <TextInput
          label="Page title"
          value={draft.pageCopy.title}
          onChange={(v) => setField('pageCopy.title', v)}
        />
        <TextInput
          label="Description"
          rows={2}
          value={draft.pageCopy.description}
          onChange={(v) => setField('pageCopy.description', v)}
        />
      </SectionCard>

      <SectionCard
        title="Gallery photos"
        description={`${draft.portfolio.length} photos · First 8 also show on the Home page.`}
        actions={
          <MultiImageUploader label="" onAdd={addPhotos} hint="Select multiple photos at once." />
        }
      >
        <div className="admin-thumb-grid admin-thumb-grid-lg">
          {draft.portfolio.map((item, i) => (
            <div key={item.id} className="admin-thumb-card">
              <div className="admin-thumb-meta">
                <strong>#{i + 1}</strong>
                <div className="admin-inline-actions">
                  <button
                    type="button"
                    className="admin-btn admin-btn-ghost admin-btn-sm"
                    onClick={() => moveItem(i, -1)}
                    disabled={i === 0}
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    className="admin-btn admin-btn-ghost admin-btn-sm"
                    onClick={() => moveItem(i, 1)}
                    disabled={i === draft.portfolio.length - 1}
                  >
                    ↓
                  </button>
                </div>
              </div>
              <MediaUploader
                value={item.src}
                onChange={(url) => updateItem(i, 'src', url)}
              />
              <TextInput
                label="Description (alt text)"
                value={item.alt}
                onChange={(v) => updateItem(i, 'alt', v)}
              />
              <Field label="Category">
                <select
                  className="admin-input"
                  value={item.category}
                  onChange={(e) => updateItem(i, 'category', e.target.value)}
                >
                  {CATEGORY_OPTIONS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </Field>
              <label className="admin-check">
                <input
                  type="checkbox"
                  checked={!!item.tall}
                  onChange={(e) => updateItem(i, 'tall', e.target.checked)}
                />
                Tall masonry tile
              </label>
              <button
                type="button"
                className="admin-btn admin-btn-danger admin-btn-sm"
                onClick={() => removeItem(i)}
              >
                Remove photo
              </button>
            </div>
          ))}
        </div>
      </SectionCard>

      <SaveBar onSave={save} saving={saving} savedFlash={savedFlash} dirty={dirty} />
    </div>
  )
}
