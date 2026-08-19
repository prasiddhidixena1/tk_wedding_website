import { useContent } from '../../context/ContentContext'
import { SectionCard, TextInput, SaveBar, useDraft } from '../components/FormBits'
import MediaUploader, { MultiImageUploader } from '../components/MediaUploader'

export default function HomeEditor() {
  const { content, ready, saving, updateContent } = useContent()
  const seed = content
    ? {
        heroMedia: content.heroMedia,
        home: content.home,
        categories: content.categories,
        testimonials: content.testimonials,
        instagramPosts: content.instagramPosts,
      }
    : {
        heroMedia: {},
        home: {},
        categories: [],
        testimonials: [],
        instagramPosts: [],
      }
  const { draft, setDraft, setField, dirty, savedFlash, markSaved } = useDraft(
    seed,
    ready && !!content
  )

  if (!ready || !content) return <p className="admin-loading">Loading…</p>

  async function save() {
    await updateContent((prev) => ({
      ...prev,
      heroMedia: draft.heroMedia,
      home: draft.home,
      categories: draft.categories,
      testimonials: draft.testimonials,
      instagramPosts: draft.instagramPosts,
    }))
    markSaved()
  }

  function updateCategory(i, key, value) {
    const next = structuredClone(draft.categories)
    next[i] = { ...next[i], [key]: value }
    setDraft({ ...draft, categories: next })
  }

  function updateTestimonial(i, key, value) {
    const next = structuredClone(draft.testimonials)
    next[i] = { ...next[i], [key]: value }
    setDraft({ ...draft, testimonials: next })
  }

  function addTestimonial() {
    setDraft({
      ...draft,
      testimonials: [
        ...draft.testimonials,
        { id: Date.now(), quote: '', couple: '', location: '' },
      ],
    })
  }

  function removeTestimonial(i) {
    setDraft({
      ...draft,
      testimonials: draft.testimonials.filter((_, idx) => idx !== i),
    })
  }

  function updateIg(i, key, value) {
    const next = structuredClone(draft.instagramPosts)
    next[i] = { ...next[i], [key]: value }
    setDraft({ ...draft, instagramPosts: next })
  }

  function addIg(urls) {
    setDraft({
      ...draft,
      instagramPosts: [
        ...draft.instagramPosts,
        ...urls.map((src, i) => ({
          id: `ig-${Date.now()}-${i}`,
          src,
          alt: `Instagram photo ${draft.instagramPosts.length + i + 1}`,
          href: content.site.instagram,
        })),
      ],
    })
  }

  function removeIg(i) {
    setDraft({
      ...draft,
      instagramPosts: draft.instagramPosts.filter((_, idx) => idx !== i),
    })
  }

  return (
    <div className="admin-page">
      <header className="admin-page-head">
        <h1>Home page</h1>
        <p>
          Everything on the homepage — from the big hero video at the top to the Instagram strip
          and “inquire” band at the bottom.
        </p>
      </header>

      <SectionCard
        title="1. Hero (top of homepage)"
        description="Full-screen opening photo or video visitors see first."
      >
        <div className="admin-grid-2">
          <MediaUploader
            label="Hero photo (desktop)"
            hint="Used as poster and fallback if video fails."
            value={draft.heroMedia.image}
            onChange={(url) => setField('heroMedia.image', url)}
          />
          <MediaUploader
            label="Hero photo (mobile)"
            hint="Smaller crop for phones. Can be the same as desktop."
            value={draft.heroMedia.imageMobile}
            onChange={(url) => setField('heroMedia.imageMobile', url)}
          />
        </div>
        <MediaUploader
          label="Hero background video (optional)"
          hint="MP4 works best. Or paste a direct video URL. Leave empty to show photo only."
          value={draft.heroMedia.video}
          onChange={(url) => setField('heroMedia.video', url)}
          allowVideo
        />
      </SectionCard>

      <SectionCard
        title="2. Intro text"
        description="Short studio introduction under the hero. Use {name}, {photographer}, or {locations} to insert site info automatically."
      >
        <TextInput
          label="Small label"
          value={draft.home.introLabel}
          onChange={(v) => setField('home.introLabel', v)}
        />
        <TextInput
          label="Headline"
          value={draft.home.introTitle}
          onChange={(v) => setField('home.introTitle', v)}
        />
        <TextInput
          label="Paragraph"
          rows={4}
          value={draft.home.introText}
          onChange={(v) => setField('home.introText', v)}
        />
      </SectionCard>

      <SectionCard
        title="3. Category cards"
        description="Four boxes linking to Portfolio filters (Wedding, Pre-Wedding, etc.)."
      >
        <div className="admin-list">
          {draft.categories.map((c, i) => (
            <div key={c.id} className="admin-list-item">
              <h3>{c.label || `Category ${i + 1}`}</h3>
              <div className="admin-grid-2">
                <TextInput
                  label="Label"
                  value={c.label}
                  onChange={(v) => updateCategory(i, 'label', v)}
                />
                <TextInput
                  label="Short blurb"
                  value={c.blurb}
                  onChange={(v) => updateCategory(i, 'blurb', v)}
                />
              </div>
              <MediaUploader
                label="Cover photo"
                value={c.cover}
                onChange={(url) => updateCategory(i, 'cover', url)}
              />
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title="4. Testimonials"
        description="Rotating couple quotes on the homepage."
        actions={
          <button type="button" className="admin-btn admin-btn-secondary" onClick={addTestimonial}>
            + Add quote
          </button>
        }
      >
        <div className="admin-list">
          {draft.testimonials.map((t, i) => (
            <div key={t.id ?? i} className="admin-list-item">
              <div className="admin-list-item-head">
                <h3>Quote {i + 1}</h3>
                <button
                  type="button"
                  className="admin-btn admin-btn-danger admin-btn-sm"
                  onClick={() => removeTestimonial(i)}
                >
                  Remove
                </button>
              </div>
              <TextInput
                label="Quote"
                rows={3}
                value={t.quote}
                onChange={(v) => updateTestimonial(i, 'quote', v)}
              />
              <div className="admin-grid-2">
                <TextInput
                  label="Couple names"
                  value={t.couple}
                  onChange={(v) => updateTestimonial(i, 'couple', v)}
                />
                <TextInput
                  label="Location"
                  value={t.location}
                  onChange={(v) => updateTestimonial(i, 'location', v)}
                />
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title="5. Instagram strip"
        description="Photo tiles that link to your Instagram."
      >
        <MultiImageUploader onAdd={addIg} label="Add Instagram photos" />
        <div className="admin-thumb-grid">
          {draft.instagramPosts.map((p, i) => (
            <div key={p.id} className="admin-thumb-card">
              <MediaUploader
                value={p.src}
                onChange={(url) => updateIg(i, 'src', url)}
                allowUrl={false}
              />
              <TextInput
                label="Alt text"
                value={p.alt}
                onChange={(v) => updateIg(i, 'alt', v)}
              />
              <TextInput
                label="Link URL"
                value={p.href}
                onChange={(v) => updateIg(i, 'href', v)}
              />
              <button
                type="button"
                className="admin-btn admin-btn-danger admin-btn-sm"
                onClick={() => removeIg(i)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard
        title="6. Bottom call-to-action"
        description="Dark band at the bottom of the homepage inviting inquiries."
      >
        <TextInput
          label="Headline"
          value={draft.home.ctaTitle}
          onChange={(v) => setField('home.ctaTitle', v)}
        />
        <TextInput
          label="Supporting text"
          value={draft.home.ctaText}
          onChange={(v) => setField('home.ctaText', v)}
        />
        <TextInput
          label="Button text"
          value={draft.home.ctaButton}
          onChange={(v) => setField('home.ctaButton', v)}
        />
        <MediaUploader
          label="Background photo (optional)"
          hint="Leave empty to use a portfolio photo automatically."
          value={draft.home.ctaImage}
          onChange={(url) => setField('home.ctaImage', url)}
        />
      </SectionCard>

      <SectionCard title="Section labels (optional)" description="Small titles above each home block.">
        <div className="admin-grid-2">
          <TextInput
            label="Stories section label"
            value={draft.home.storiesLabel}
            onChange={(v) => setField('home.storiesLabel', v)}
          />
          <TextInput
            label="Stories headline"
            value={draft.home.storiesTitle}
            onChange={(v) => setField('home.storiesTitle', v)}
          />
          <TextInput
            label="Stories description"
            value={draft.home.storiesLead}
            onChange={(v) => setField('home.storiesLead', v)}
          />
          <TextInput
            label="Categories headline"
            value={draft.home.categoriesTitle}
            onChange={(v) => setField('home.categoriesTitle', v)}
          />
          <TextInput
            label="Testimonials headline"
            value={draft.home.testimonialsTitle}
            onChange={(v) => setField('home.testimonialsTitle', v)}
          />
        </div>
      </SectionCard>

      <SaveBar onSave={save} saving={saving} savedFlash={savedFlash} dirty={dirty} />
    </div>
  )
}
