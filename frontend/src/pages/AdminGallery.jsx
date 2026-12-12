import { useEffect, useState } from 'react';
import { API_BASE, apiRequest } from '../api.js';

export default function AdminGallery() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const load = () => apiRequest('/api/admin/gallery').then((data) => setItems(data.images)).catch((requestError) => setError(requestError.message));
  useEffect(() => { load(); }, []);

  async function upload(event) {
    event.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');
    const form = event.currentTarget;
    try {
      await apiRequest('/api/admin/gallery', { method: 'POST', body: new FormData(form) });
      form.reset();
      setMessage('Gallery image uploaded.');
      await load();
    } catch (requestError) { setError(requestError.message); } finally { setLoading(false); }
  }

  async function remove(id) {
    if (!window.confirm('Delete this gallery image?')) return;
    try { await apiRequest(`/api/admin/gallery/${id}`, { method: 'DELETE' }); await load(); } catch (requestError) { setError(requestError.message); }
  }

  return (
    <section className="admin-page"><div className="admin-page__heading"><div><p className="eyebrow">Visual library</p><h1>Gallery</h1></div></div>{error && <p className="form-error" role="alert">{error}</p>}{message && <p className="form-success" role="status">{message}</p>}<form className="admin-upload" onSubmit={upload}><label>Title<input name="title" required /></label><label>Category<input name="category" /></label><label>Alt text<input name="altText" /></label><label>Image<input name="image" type="file" accept="image/png,image/jpeg,image/webp,image/gif" required /></label><button className="button button--primary" type="submit" disabled={loading}>{loading ? 'Uploading...' : 'Upload image'}</button></form><div className="admin-gallery-grid">{items.map((item) => <article key={item.id}><img src={`${API_BASE}${item.image_path}`} alt={item.alt_text || item.title} /><div><span><strong>{item.title}</strong><small>{item.category || 'Uncategorised'}</small></span><button type="button" onClick={() => remove(item.id)}>Delete</button></div></article>)}</div></section>
  );
}
