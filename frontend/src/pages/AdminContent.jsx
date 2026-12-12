import { useEffect, useState } from 'react';
import { apiRequest } from '../api.js';

export default function AdminContent() {
  const [services, setServices] = useState([]);
  const [packages, setPackages] = useState([]);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const load = async () => {
    try {
      const [serviceData, packageData] = await Promise.all([
        apiRequest('/api/admin/services'),
        apiRequest('/api/admin/packages'),
      ]);
      setServices(serviceData.services);
      setPackages(packageData.packages);
    } catch (requestError) {
      setError(requestError.message);
    }
  };
  useEffect(() => { load(); }, []);

  async function addService(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    try {
      await apiRequest('/api/admin/services', { method: 'POST', body: JSON.stringify({
        title: data.title, slug: data.slug, description: data.description, imageUrl: data.imageUrl,
      }) });
      event.currentTarget.reset();
      setMessage('Service created.');
      await load();
    } catch (requestError) { setError(requestError.message); }
  }

  async function deleteService(id) {
    if (!window.confirm('Delete this service?')) return;
    await apiRequest(`/api/admin/services/${id}`, { method: 'DELETE' });
    await load();
  }

  async function addPackage(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    try {
      await apiRequest('/api/admin/packages', { method: 'POST', body: JSON.stringify({
        title: data.title,
        description: data.description,
        price: data.price || null,
        features: data.features.split('\n').map((item) => item.trim()).filter(Boolean),
      }) });
      event.currentTarget.reset();
      setMessage('Package created.');
      await load();
    } catch (requestError) { setError(requestError.message); }
  }

  async function deletePackage(id) {
    if (!window.confirm('Delete this package?')) return;
    await apiRequest(`/api/admin/packages/${id}`, { method: 'DELETE' });
    await load();
  }

  return (
    <section className="admin-page"><div className="admin-page__heading"><div><p className="eyebrow">Website content</p><h1>Services & Packages</h1></div></div>{error && <p className="form-error" role="alert">{error}</p>}{message && <p className="form-success" role="status">{message}</p>}
      <div className="admin-content-grid">
        <article className="admin-panel"><h2>Add a service</h2><form className="admin-form" onSubmit={addService}><label>Title<input name="title" required /></label><label>Slug<input name="slug" required placeholder="example-weddings" /></label><label>Description<textarea name="description" required /></label><label>Image URL<input name="imageUrl" placeholder="Optional" /></label><button className="button button--primary" type="submit">Create service</button></form><div className="admin-mini-list">{services.map((item) => <div key={item.id}><span><strong>{item.title}</strong><small>{item.slug}</small></span><button type="button" onClick={() => deleteService(item.id)}>Delete</button></div>)}</div></article>
        <article className="admin-panel"><h2>Add a package</h2><form className="admin-form" onSubmit={addPackage}><label>Title<input name="title" required /></label><label>Description<textarea name="description" required /></label><label>Price <small>(optional)</small><input name="price" type="number" step="0.01" /></label><label>Features, one per line<textarea name="features" /></label><button className="button button--primary" type="submit">Create package</button></form><div className="admin-mini-list">{packages.map((item) => <div key={item.id}><span><strong>{item.title}</strong><small>{item.price ? `Price: ${item.price}` : 'No fixed price'}</small></span><button type="button" onClick={() => deletePackage(item.id)}>Delete</button></div>)}</div></article>
      </div>
    </section>
  );
}
