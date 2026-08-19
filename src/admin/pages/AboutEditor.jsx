import { useContent } from '../../context/ContentContext'
import { SectionCard, TextInput, SaveBar, useDraft } from '../components/FormBits'
import MediaUploader from '../components/MediaUploader'

export default function AboutEditor() {
  const { content, ready, saving, updateContent } = useContent()
  const seed = content
    ? {
        about: content.about,
        press: content.press,
        pageCopy: content.pageCopy.about,
      }
    : { about: { achievements: [] }, press: [], pageCopy: {} }
  const { draft, setDraft, setField, dirty, savedFlash, markSaved } = useDraft(
    seed,
    ready && !!content
  )

  if (!ready || !content) return <p className="admin-loading">Loading…</p>

  async function save() {
    await updateContent((prev) => ({
      ...prev,
      about: draft.about,
      press: draft.press,
      pageCopy: { ...prev.pageCopy, about: draft.pageCopy },
    }))
    markSaved()
  }

  function updateAchievement(i, value) {
    const next = [...draft.about.achievements]
    next[i] = value
    setField('about.achievements', next)
  }

  function addAchievement() {
    setField('about.achievements', [...draft.about.achievements, 'New achievement'])
  }

  function removeAchievement(i) {
    setField(
      'about.achievements',
      draft.about.achievements.filter((_, idx) => idx !== i)
    )
  }

  function updatePress(i, key, value) {
    const next = structuredClone(draft.press)
    next[i] = { ...next[i], [key]: value }
    setDraft({ ...draft, press: next })
  }

  return (
    <div className="admin-page">
      <header className="admin-page-head">
        <h1>About page</h1>
        <p>Photographer portrait, bio, philosophy, achievements, and the stats strip.</p>
      </header>

      <SectionCard title="Page header">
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
      </SectionCard>

      <SectionCard title="Portrait & bio">
        <MediaUploader
          label="Portrait photo"
          value={draft.about.portrait}
          onChange={(url) => setField('about.portrait', url)}
        />
        <TextInput
          label="Bio"
          rows={5}
          value={draft.about.bio}
          onChange={(v) => setField('about.bio', v)}
        />
        <TextInput
          label="Philosophy"
          rows={4}
          value={draft.about.philosophy}
          onChange={(v) => setField('about.philosophy', v)}
        />
      </SectionCard>

      <SectionCard
        title="Achievements list"
        actions={
          <button type="button" className="admin-btn admin-btn-secondary" onClick={addAchievement}>
            + Add line
          </button>
        }
      >
        <div className="admin-list">
          {draft.about.achievements.map((line, i) => (
            <div key={i} className="admin-list-item admin-list-item-row">
              <TextInput
                label={`Line ${i + 1}`}
                value={line}
                onChange={(v) => updateAchievement(i, v)}
              />
              <button
                type="button"
                className="admin-btn admin-btn-danger admin-btn-sm"
                onClick={() => removeAchievement(i)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title="Stats strip"
        description="Numbers shown on About and Home (e.g. 200+ weddings)."
      >
        <div className="admin-grid-2">
          {draft.press.map((p, i) => (
            <div key={i} className="admin-list-item">
              <TextInput
                label="Number / value"
                value={p.value}
                onChange={(v) => updatePress(i, 'value', v)}
              />
              <TextInput
                label="Label"
                value={p.label}
                onChange={(v) => updatePress(i, 'label', v)}
              />
            </div>
          ))}
        </div>
      </SectionCard>

      <SaveBar onSave={save} saving={saving} savedFlash={savedFlash} dirty={dirty} />
    </div>
  )
}
