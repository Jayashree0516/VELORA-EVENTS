import { useMemo, useState, useCallback } from 'react';
import GalleryLightbox from '../components/GalleryLightbox.jsx';
import PageHero from '../components/PageHero.jsx';
import PageMeta from '../components/PageMeta.jsx';
import { galleryImages } from '../data/gallery.js';

const categories = ['All moments', ...new Set(galleryImages.map((image) => image.category))];

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('All moments');
  const [selectedImage, setSelectedImage] = useState(null);
  const visibleImages = useMemo(() => selectedCategory === 'All moments' ? galleryImages : galleryImages.filter((image) => image.category === selectedCategory), [selectedCategory]);
  const closeLightbox = useCallback(() => setSelectedImage(null), []);

  return (
    <>
      <PageMeta title="Gallery" description="Step into the atmosphere of celebrations, gatherings and thoughtful event design by VELORA EVENTS." />
      <main id="main-content">
        <PageHero className="page-hero--floral page-hero--gallery" eyebrow="A visual journal" title="The atmosphere is" emphasis="everything." description="A collection of spaces, gestures and little details that tell the story of an occasion." />
        <section className="section gallery-page"><div className="container">
          <div className="filter-bar" role="group" aria-label="Filter gallery by event type">{categories.map((category) => <button key={category} className={selectedCategory === category ? 'filter-chip filter-chip--active' : 'filter-chip'} type="button" aria-pressed={selectedCategory === category} onClick={() => setSelectedCategory(category)}>{category}</button>)}</div>
          <div className="gallery-grid" aria-live="polite">{visibleImages.map((image, index) => <button className={`gallery-tile gallery-tile--${index % 5}`} key={image.caption} type="button" onClick={() => setSelectedImage(image)} aria-label={`View image: ${image.caption}`}><img src={image.src} alt={image.alt} loading="lazy" decoding="async" /><span className="gallery-tile__caption">{image.caption}<span aria-hidden="true">↗</span></span></button>)}</div>
        </div></section>
      </main>
      <GalleryLightbox image={selectedImage} onClose={closeLightbox} />
    </>
  );
}
