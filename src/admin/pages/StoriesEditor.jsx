import { useState } from 'react'
import { useContent } from '../../context/ContentContext'
import { SectionCard, TextInput, SaveBar, useDraft, Field } from '../components/FormBits'
import MediaUploader, { MultiImageUploader } from '../components/MediaUploader'

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export default function StoriesEditor() {
  const { content, ready, saving, updateContent } = useContent()
  const { draft, setDraft, dirty, savedFlash, markSaved } = useDraft(
    content ? content.stories : [],
    ready && !!content
  )
  const [openSlug, setOpenSlug] = useState(null)

  if (!ready || !content) return <p className="admin-loading">Loading…</p>

  async function save() {
    await updateContent((prev) => ({ ...prev, stories: draft }))
    markSaved()
  }

  function updateStory(i, key, value) {
    const next = structuredClone(draft)
    next[i] = { ...next[i], [key]: value }
    setDraft(next)
  }

  function addStory() {
    const slug = `new-story-${Date.now()}`
    setDraft([
      ...draft,
      {
        slug,
        couple: 'Couple names',
        location: '',
        locationTag: '',
        date: '',
        cover: '',
        hero: '',
        category: 'wedding',
        excerpt: '',
        narrative: '',
        gallery: [],
      },
    ])
    setOpenSlug(slug)
  }

  function removeStory(i) {
    if (!confirm('Delete this love story from the website?')) return
    setDraft(draft.filter((_, idx) => idx !== i))
  }

  function addGallery(i, urls) {
    const next = structuredClone(draft)
    next[i].gallery = [...(next[i].gallery || []), ...urls]
    setDraft(next)
  }

  function updateGalleryItem(storyIndex, photoIndex, url) {
    const next = structuredClone(draft)
    next[storyIndex].gallery[photoIndex] = url
    setDraft(next)
  }

  function removeGalleryItem(storyIndex, photoIndex) {
    const next = structuredClone(draft)
    next[storyIndex].gallery = next[storyIndex].gallery.filter((_, idx) => idx !== photoIndex)
    setDraft(next)
  }

  return (
    <div className="admin-page">
      <header className="admin-page-head">
        <h1>Love stories</h1>
        <p>
          Each story has its own page (`/stories/…`), and also appears in the Featured stories
          section on Home.
        </p>
      </header>

      <SectionCard
        title="All stories"
        description={`${draft.length} stories`}
        actions={
          <button type="button" className="admin-btn admin-btn-secondary" onClick={addStory}>
            + Add love story
          </button>
        }
      >
        <div className="admin-list">
          {draft.map((story, i) => {
            const open = openSlug === story.slug
            return (
              <div key={story.slug} className="admin-list-item">
                <div className="admin-list-item-head">
                  <div>
                    <h3>{story.couple || 'Untitled story'}</h3>
                    <p className="admin-hint" style={{ margin: 0 }}>
                      /stories/{story.slug}
                    </p>
                  </div>
                  <div className="admin-inline-actions">
                    <button
                      type="button"
                      className="admin-btn admin-btn-ghost admin-btn-sm"
                      onClick={() => setOpenSlug(open ? null : story.slug)}
                    >
                      {open ? 'Collapse' : 'Edit'}
                    </button>
                    <button
                      type="button"
                      className="admin-btn admin-btn-danger admin-btn-sm"
                      onClick={() => removeStory(i)}
                    >
                      Delete
                    </button>
                  </div>
                </div>

                {open && (
                  <div className="admin-story-edit">
                    <div className="admin-grid-2">
                      <TextInput
                        label="Couple names"
                        value={story.couple}
                        onChange={(v) => {
                          const next = structuredClone(draft)
                          next[i] = { ...next[i], couple: v }
                          if (String(story.slug).startsWith('new-story-')) {
                            next[i].slug = slugify(v) || story.slug
                          }
                          setDraft(next)
                        }}
                      />
                      <TextInput
                        label="URL slug"
                        hint="Lowercase letters and dashes only. Changing this changes the page link."
                        value={story.slug}
                        onChange={(v) => updateStory(i, 'slug', slugify(v))}
                      />
                      <TextInput
                        label="Location"
                        value={story.location}
                        onChange={(v) => updateStory(i, 'location', v)}
                      />
                      <TextInput
                        label="Location tag (shown on cards)"
                        value={story.locationTag}
                        onChange={(v) => updateStory(i, 'locationTag', v)}
                      />
                      <TextInput
                        label="Date"
                        value={story.date}
                        onChange={(v) => updateStory(i, 'date', v)}
                      />
                      <Field label="Category">
                        <select
                          className="admin-input"
                          value={story.category}
                          onChange={(e) => updateStory(i, 'category', e.target.value)}
                        >
                          <option value="wedding">Wedding</option>
                          <option value="pre-wedding">Pre-Wedding</option>
                          <option value="destination">Destination</option>
                          <option value="candid">Candid</option>
                        </select>
                      </Field>
                    </div>
                    <TextInput
                      label="Short excerpt (Home page card)"
                      rows={2}
                      value={story.excerpt}
                      onChange={(v) => updateStory(i, 'excerpt', v)}
                    />
                    <TextInput
                      label="Full story narrative"
                      rows={5}
                      value={story.narrative}
                      onChange={(v) => updateStory(i, 'narrative', v)}
                    />
                    <div className="admin-grid-2">
                      <MediaUploader
                        label="Cover photo (Home card)"
                        value={story.cover}
                        onChange={(url) => updateStory(i, 'cover', url)}
                      />
                      <MediaUploader
                        label="Hero photo (story page top)"
                        value={story.hero}
                        onChange={(url) => updateStory(i, 'hero', url)}
                      />
                    </div>
                    <div className="admin-field">
                      <label className="admin-label">Story gallery</label>
                      <MultiImageUploader onAdd={(urls) => addGallery(i, urls)} />
                      <div className="admin-thumb-grid">
                        {(story.gallery || []).map((src, gi) => (
                          <div key={gi} className="admin-thumb-card">
                            <MediaUploader
                              value={src}
                              onChange={(url) => updateGalleryItem(i, gi, url)}
                            />
                            <button
                              type="button"
                              className="admin-btn admin-btn-danger admin-btn-sm"
                              onClick={() => removeGalleryItem(i, gi)}
                            >
                              Remove
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </SectionCard>

      <SaveBar onSave={save} saving={saving} savedFlash={savedFlash} dirty={dirty} />
    </div>
  )
}
