import { useRef, useState } from 'react';

export default function ServiceImageCarousel({ images, label }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef(null);
  const image = images[activeIndex];

  const move = (offset) => {
    setActiveIndex((index) => (index + offset + images.length) % images.length);
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.changedTouches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const distance = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(distance) < 45) return;
    move(distance > 0 ? -1 : 1);
  };

  return (
    <div className="service-image-carousel" aria-label={label} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
      <figure className="service-image-carousel__slide" aria-live="polite">
        <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
        <figcaption>{image.caption}</figcaption>
      </figure>
      <div className="service-image-carousel__controls">
        <button type="button" aria-label="Previous photograph" onClick={() => move(-1)}>←</button>
        <div className="service-image-carousel__indicators" aria-label="Choose a photograph">
          {images.map((item, index) => (
            <button
              type="button"
              key={item.src}
              className={index === activeIndex ? 'is-active' : ''}
              aria-label={`Show photograph ${index + 1}`}
              aria-pressed={index === activeIndex}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
        <button type="button" aria-label="Next photograph" onClick={() => move(1)}>→</button>
      </div>
    </div>
  );
}
