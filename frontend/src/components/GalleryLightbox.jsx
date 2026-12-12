import { useEffect, useRef } from 'react';

export default function GalleryLightbox({ image, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!image) return undefined;
    const previousFocus = document.activeElement;
    closeRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'Tab') {
        const focusable = document.querySelectorAll('.lightbox__dialog button:not([disabled]), .lightbox__dialog a[href]');
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus?.();
    };
  }, [image, onClose]);

  if (!image) return null;
  return (
    <div className="lightbox" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="lightbox__dialog" role="dialog" aria-modal="true" aria-label={image.caption}>
        <button className="lightbox__close" type="button" ref={closeRef} onClick={onClose} aria-label="Close image">×</button>
        <img src={image.src} alt={image.alt} />
        <p>{image.caption} <span>— {image.category}</span></p>
      </section>
    </div>
  );
}
