import { useCallback, useEffect, useMemo, useState } from 'react';
import GalleryLightbox from '../components/GalleryLightbox.jsx';
import PageHero from '../components/PageHero.jsx';
import PageMeta from '../components/PageMeta.jsx';
import { API_BASE, apiRequest } from '../api.js';
import { galleryImages as originalGalleryImages } from '../data/gallery.js';

const normalizeIdentity = (value) => String(value || '').trim().toLowerCase().replace(/\s+/g, ' ');
const normalizeCategory = (value) => {
  const category = String(value || 'Uncategorised').trim();
  return category.toLowerCase() === 'weddings' ? 'Wedding' : category;
};

function mergeGalleryImages(uploadedImages) {
  const seenPaths = new Set();
  const seenDescriptions = new Set();
  const allImages = [
    ...originalGalleryImages.map((image) => ({
      ...image,
      category: normalizeCategory(image.category),
      key: `original-${image.src}`,
    })),
    ...uploadedImages.map((image) => ({
      ...image,
      category: normalizeCategory(image.category),
      key: `uploaded-${image.id}`,
    })),
  ];

  return allImages.filter((image) => {
    const path = new URL(image.src, window.location.origin).pathname.toLowerCase();
    const description = [image.caption, image.category, image.alt].map(normalizeIdentity).join('|');
    if (seenPaths.has(path) || seenDescriptions.has(description)) return false;
    seenPaths.add(path);
    seenDescriptions.add(description);
    return true;
  });
}

export default function Gallery() {
  const [uploadedImages, setUploadedImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All moments');
  const [selectedImage, setSelectedImage] = useState(null);
  const images = useMemo(() => mergeGalleryImages(uploadedImages), [uploadedImages]);
  const categories = useMemo(
    () => ['All moments', ...new Set(images.map((image) => image.category))],
    [images],
  );
  const visibleImages = useMemo(
    () => selectedCategory === 'All moments' || !categories.includes(selectedCategory)
      ? images
      : images.filter((image) => image.category === selectedCategory),
    [categories, images, selectedCategory],
  );
  const closeLightbox = useCallback(() => setSelectedImage(null), []);

  const loadImages = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await apiRequest('/api/gallery');
      if (!Array.isArray(data.images)) {
        throw new Error('The gallery returned an unexpected response.');
      }
      setUploadedImages(data.images.map((image) => {
        if (typeof image.image_path !== 'string' || !image.image_path.trim()) {
          throw new Error('A gallery image is missing its public file path.');
        }
        return {
          id: image.id,
          src: new URL(image.image_path, `${API_BASE.replace(/\/+$/, '')}/`).href,
          alt: image.alt_text || image.title || 'VELORA EVENTS gallery image',
          category: image.category || 'Uncategorised',
          caption: image.title || 'Event photograph',
        };
      }));
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadImages();
    window.addEventListener('focus', loadImages);
    return () => window.removeEventListener('focus', loadImages);
  }, [loadImages]);

  return (
    <>
      <PageMeta title="Gallery" description="Step into the atmosphere of celebrations, gatherings and thoughtful event design by VELORA EVENTS." />
      <main id="main-content">
        <PageHero className="page-hero--floral page-hero--gallery" eyebrow="A visual journal" title="The atmosphere is" emphasis="everything." description="A collection of spaces, gestures and little details that tell the story of an occasion." />
        <section className="section gallery-page"><div className="container">
          {images.length > 0 && <div className="filter-bar" role="group" aria-label="Filter gallery by event type">{categories.map((category) => <button key={category} className={selectedCategory === category ? 'filter-chip filter-chip--active' : 'filter-chip'} type="button" aria-pressed={selectedCategory === category} onClick={() => setSelectedCategory(category)}>{category}</button>)}</div>}
          {loading && images.length === 0 && <p className="gallery-state" role="status">Loading the gallery...</p>}
          {error && <p className="form-error" role="alert">{error}</p>}
          {!loading && !error && images.length === 0 && <p className="gallery-state" role="status">Our gallery is being prepared. Please check back soon.</p>}
          {visibleImages.length > 0 && <div className="gallery-grid" aria-live="polite">{visibleImages.map((image, index) => <button className={`gallery-tile gallery-tile--${index % 5}`} key={image.key} type="button" onClick={() => setSelectedImage(image)} aria-label={`View image: ${image.caption}`}><img src={image.src} alt={image.alt} loading="lazy" decoding="async" /><span className="gallery-tile__caption">{image.caption}<span aria-hidden="true">↗</span></span></button>)}</div>}
        </div></section>
      </main>
      <GalleryLightbox image={selectedImage} onClose={closeLightbox} />
    </>
  );
}
