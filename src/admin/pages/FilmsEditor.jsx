import { useContent } from '../../context/ContentContext'
import { SectionCard, TextInput, SaveBar, useDraft, Field } from '../components/FormBits'
import MediaUploader, { VideoUploader } from '../components/MediaUploader'

export default function FilmsEditor() {
  const { content, ready, saving, updateContent } = useContent()
  const seed = content
    ? { films: content.films, pageCopy: content.pageCopy.films }
    : { films: [], pageCopy: {} }
  const { draft, setDraft, dirty, savedFlash, markSaved, setField } = useDraft(
    seed,
    ready && !!content
  )

  if (!ready || !content) return <p className="admin-loading">Loading…</p>

  async function save() {
    await updateContent((prev) => ({
      ...prev,
      films: draft.films,
      pageCopy: { ...prev.pageCopy, films: draft.pageCopy },
    }))
    markSaved()
  }

  function updateFilm(i, key, value) {
    const next = structuredClone(draft.films)
    next[i] = { ...next[i], [key]: value }
    setDraft({ ...draft, films: next })
  }

  function addFilm() {
    setDraft({
      ...draft,
      films: [
        ...draft.films,
        {
          id: `f-${Date.now()}`,
          title: 'New film',
          thumb: '',
          video: '',
          duration: '1:00',
          type: 'Film',
        },
      ],
    })
  }

  function removeFilm(i) {
    setDraft({ ...draft, films: draft.films.filter((_, idx) => idx !== i) })
  }

  return (
    <div className="admin-page">
      <header className="admin-page-head">
        <h1>Films & Reels</h1>
        <p>
          Manage the Films page. Upload a thumbnail photo for each item, then add a video file or
          paste a hosted MP4 URL.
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
        title="Films list"
        description={`${draft.films.length} items`}
        actions={
          <button type="button" className="admin-btn admin-btn-secondary" onClick={addFilm}>
            + Add film / reel
          </button>
        }
      >
        <div className="admin-list">
          {draft.films.map((film, i) => (
            <div key={film.id} className="admin-list-item">
              <div className="admin-list-item-head">
                <h3>{film.title || `Film ${i + 1}`}</h3>
                <button
                  type="button"
                  className="admin-btn admin-btn-danger admin-btn-sm"
                  onClick={() => removeFilm(i)}
                >
                  Remove
                </button>
              </div>
              <div className="admin-grid-2">
                <TextInput
                  label="Title"
                  value={film.title}
                  onChange={(v) => updateFilm(i, 'title', v)}
                />
                <TextInput
                  label="Duration (e.g. 3:42)"
                  value={film.duration}
                  onChange={(v) => updateFilm(i, 'duration', v)}
                />
              </div>
              <Field label="Type">
                <select
                  className="admin-input"
                  value={film.type}
                  onChange={(e) => updateFilm(i, 'type', e.target.value)}
                >
                  <option value="Film">Film</option>
                  <option value="Reel">Reel</option>
                </select>
              </Field>
              <MediaUploader
                label="Thumbnail photo"
                value={film.thumb}
                onChange={(url) => updateFilm(i, 'thumb', url)}
              />
              <VideoUploader
                label="Video"
                hint="Upload MP4/WebM under 25MB, or paste a direct video URL."
                value={film.video}
                onChange={(url) => updateFilm(i, 'video', url)}
              />
            </div>
          ))}
        </div>
      </SectionCard>

      <SaveBar onSave={save} saving={saving} savedFlash={savedFlash} dirty={dirty} />
    </div>
  )
}
