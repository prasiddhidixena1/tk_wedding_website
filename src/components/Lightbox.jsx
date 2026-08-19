import { useEffect, useCallback } from 'react'
import { useBodyScrollLock, useSwipe } from '../hooks/useUI'

export default function Lightbox({
  items = [],
  index = 0,
  onClose,
  onPrev,
  onNext,
  mode = 'image',
}) {
  useBodyScrollLock(true)

  const item = items[index]
  const swipe = useSwipe(onNext, onPrev)

  const onKey = useCallback(
    (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    },
    [onClose, onPrev, onNext]
  )

  useEffect(() => {
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onKey])

  if (!item) return null

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Media viewer"
      onClick={onClose}
      {...swipe}
    >
      <button
        type="button"
        className="lightbox-close"
        aria-label="Close"
        onClick={onClose}
      >
        ×
      </button>

      {items.length > 1 && (
        <>
          <button
            type="button"
            className="lightbox-nav prev"
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation()
              onPrev()
            }}
          >
            ‹
          </button>
          <button
            type="button"
            className="lightbox-nav next"
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation()
              onNext()
            }}
          >
            ›
          </button>
        </>
      )}

      <div onClick={(e) => e.stopPropagation()}>
        {mode === 'video' || item.video ? (
          <video
            className="lightbox-video"
            src={item.video || item.src}
            poster={item.thumb || item.src}
            controls
            autoPlay
            playsInline
          />
        ) : (
          <img
            className="lightbox-media"
            src={item.src || item}
            alt={item.alt || 'Gallery image'}
            draggable={false}
          />
        )}
        {(item.title || item.alt) && (
          <p className="lightbox-caption">{item.title || item.alt}</p>
        )}
      </div>

      {items.length > 1 && (
        <span className="lightbox-counter">
          {index + 1} / {items.length}
        </span>
      )}
    </div>
  )
}
