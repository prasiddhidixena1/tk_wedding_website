import { useContent } from '../../context/ContentContext'
import { SectionCard, TextInput, SaveBar, useDraft } from '../components/FormBits'

export default function ContactEditor() {
  const { content, ready, saving, updateContent } = useContent()
  const seed = content
    ? {
        site: content.site,
        pageCopy: content.pageCopy.contact,
      }
    : { site: { meta: {} }, pageCopy: {} }
  const { draft, setField, dirty, savedFlash, markSaved } = useDraft(
    seed,
    ready && !!content
  )

  if (!ready || !content) return <p className="admin-loading">Loading…</p>

  async function save() {
    await updateContent((prev) => ({
      ...prev,
      site: draft.site,
      pageCopy: { ...prev.pageCopy, contact: draft.pageCopy },
    }))
    markSaved()
  }

  return (
    <div className="admin-page">
      <header className="admin-page-head">
        <h1>Contact & site info</h1>
        <p>
          Brand name, phone, WhatsApp, Instagram, locations — used across the navbar, footer,
          contact page, and inquiry form.
        </p>
      </header>

      <SectionCard title="Brand">
        <div className="admin-grid-2">
          <TextInput
            label="Studio / brand name"
            value={draft.site.name}
            onChange={(v) => setField('site.name', v)}
          />
          <TextInput
            label="Tagline"
            value={draft.site.tagline}
            onChange={(v) => setField('site.tagline', v)}
          />
          <TextInput
            label="Photographer short name"
            value={draft.site.photographer}
            onChange={(v) => setField('site.photographer', v)}
          />
          <TextInput
            label="Photographer full name"
            value={draft.site.photographerFull}
            onChange={(v) => setField('site.photographerFull', v)}
          />
          <TextInput
            label="Locations"
            hint='e.g. "Kerala & Bangalore"'
            value={draft.site.locations}
            onChange={(v) => setField('site.locations', v)}
          />
        </div>
      </SectionCard>

      <SectionCard title="Contact details">
        <div className="admin-grid-2">
          <TextInput
            label="Phone (digits only, no +91)"
            hint="Used to build the call link"
            value={draft.site.phone}
            onChange={(v) => setField('site.phone', v)}
          />
          <TextInput
            label="Phone display"
            hint='How it appears on the site, e.g. "+91 75939 04378"'
            value={draft.site.phoneDisplay}
            onChange={(v) => setField('site.phoneDisplay', v)}
          />
          <TextInput
            label="WhatsApp number"
            hint="Country code + number, no +. Example: 917593904378"
            value={draft.site.whatsapp}
            onChange={(v) => setField('site.whatsapp', v)}
          />
          <TextInput
            label="Email"
            type="email"
            value={draft.site.email}
            onChange={(v) => setField('site.email', v)}
          />
          <TextInput
            label="Instagram URL"
            value={draft.site.instagram}
            onChange={(v) => setField('site.instagram', v)}
          />
          <TextInput
            label="Instagram handle"
            value={draft.site.handle}
            onChange={(v) => setField('site.handle', v)}
          />
          <TextInput
            label="Alt Instagram handle"
            value={draft.site.handleAlt}
            onChange={(v) => setField('site.handleAlt', v)}
          />
        </div>
      </SectionCard>

      <SectionCard title="Contact page text">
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
        title="SEO titles (browser tab / Google)"
        description="Title and description for each public page."
      >
        {['home', 'portfolio', 'films', 'about', 'contact'].map((key) => (
          <div key={key} className="admin-list-item">
            <h3 style={{ textTransform: 'capitalize' }}>{key} page</h3>
            <TextInput
              label="Title"
              value={draft.site.meta?.[key]?.title || ''}
              onChange={(v) => setField(`site.meta.${key}.title`, v)}
            />
            <TextInput
              label="Description"
              rows={2}
              value={draft.site.meta?.[key]?.description || ''}
              onChange={(v) => setField(`site.meta.${key}.description`, v)}
            />
          </div>
        ))}
      </SectionCard>

      <SaveBar onSave={save} saving={saving} savedFlash={savedFlash} dirty={dirty} />
    </div>
  )
}
