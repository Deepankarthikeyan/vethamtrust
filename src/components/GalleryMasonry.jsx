import { useEffect, useState } from 'react';

const LAYOUT = ['featured', 'sq', 'sq', 'wide', 'tall', 'sq'];

export default function GalleryMasonry({ items }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const isOpen = activeIndex !== null;
  const activeItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setActiveIndex(null);
      if (event.key === 'ArrowRight') setActiveIndex((index) => (index + 1) % items.length);
      if (event.key === 'ArrowLeft') setActiveIndex((index) => (index - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, items.length]);

  const showPrevious = () => setActiveIndex((index) => (index - 1 + items.length) % items.length);
  const showNext = () => setActiveIndex((index) => (index + 1) % items.length);

  return (
    <>
      <div className="vx-spirit-gallery" role="list">
        <div className="vx-spirit-gallery__glow" aria-hidden="true" />
        <div className="vx-gallery-masonry vx-gallery-masonry--spirit">
          {items.map((item, index) => {
            const layout = LAYOUT[index % LAYOUT.length];
            const label = item.label || item.title;

            return (
              <article
                key={item.key}
                className={`vx-gallery-masonry__cell vx-gallery-masonry__cell--${layout} gallery-item ${item.cat || ''}`}
                role="listitem"
              >
                <a
                  href={item.src}
                  className="vx-gallery-masonry__link vx-spirit-gallery__item"
                  data-caption={`${item.title}${label !== item.title ? ` · ${label}` : ''}`}
                  aria-label={`Open preview: ${item.title}`}
                  onClick={(event) => {
                    event.preventDefault();
                    setActiveIndex(index);
                  }}
                >
                  <div className="vx-gallery-masonry__media">
                    <img src={item.src} alt={item.title} loading="lazy" decoding="async" />
                  </div>
                  <div className="vx-spirit-gallery__frame" aria-hidden="true" />
                  <div className="vx-gallery-masonry__overlay vx-spirit-gallery__preview">
                    <span className="vx-spirit-gallery__preview-label">Preview</span>
                    <span className="vx-gallery-masonry__title">{item.title}</span>
                    <span className="vx-gallery-masonry__zoom" aria-hidden="true">
                      <i className="fas fa-expand" />
                    </span>
                  </div>
                </a>
              </article>
            );
          })}
        </div>
      </div>

      {activeItem && (
        <div
          className="vx-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photo preview"
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveIndex(null);
          }}
        >
          <button type="button" className="vx-lightbox__close" aria-label="Close preview" onClick={() => setActiveIndex(null)}>
            <i className="fas fa-times" />
          </button>
          <span className="vx-lightbox__counter">{activeIndex + 1} / {items.length}</span>
          <button type="button" className="vx-lightbox__nav vx-lightbox__nav--prev" aria-label="Previous photo" onClick={showPrevious}>
            <i className="fas fa-chevron-left" />
          </button>
          <figure className="vx-lightbox__figure">
            <img src={activeItem.src} alt={activeItem.title} />
            <figcaption className="vx-lightbox__caption">{activeItem.title}</figcaption>
          </figure>
          <button type="button" className="vx-lightbox__nav vx-lightbox__nav--next" aria-label="Next photo" onClick={showNext}>
            <i className="fas fa-chevron-right" />
          </button>
        </div>
      )}
    </>
  );
}
