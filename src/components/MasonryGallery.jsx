import { useMemo, useState } from 'react'
import Lightbox from './Lightbox'

export default function MasonryGallery({ items = [], filter = 'all' }) {
  const [active, setActive] = useState(null)

  const filtered = useMemo(() => {
    if (filter === 'all') return items
    return items.filter((i) => i.category === filter)
  }, [items, filter])

  const open = (i) => setActive(i)
  const close = () => setActive(null)
  const prev = () =>
    setActive((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length))
  const next = () =>
    setActive((i) => (i === null ? null : (i + 1) % filtered.length))

  return (
    <>
      <div className="masonry" key={filter}>
        {filtered.map((item, i) => (
          <button
            type="button"
            key={item.id ?? i}
            className={`masonry-item ${item.tall ? 'is-tall' : ''} fade-in`}
            style={{ animationDelay: `${(i % 8) * 0.05}s` }}
            onClick={() => open(i)}
            aria-label={`View ${item.alt || 'image'}`}
          >
            <img
              src={item.src}
              srcSet={item.srcSet}
              sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 33vw"
              alt={item.alt || 'Portfolio image'}
              loading="lazy"
              decoding="async"
            />
            <span className="masonry-zoom" aria-hidden="true" />
          </button>
        ))}
      </div>

      {active !== null && (
        <Lightbox
          items={filtered}
          index={active}
          onClose={close}
          onPrev={prev}
          onNext={next}
        />
      )}
    </>
  )
}
