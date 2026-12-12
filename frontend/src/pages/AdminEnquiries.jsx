import { useEffect, useState } from 'react';
import { apiRequest } from '../api.js';
const statuses = ['Pending', 'Confirmed', 'Rejected', 'Completed'];

export default function AdminEnquiries() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');
  const load = () => apiRequest('/api/admin/enquiries').then((data) => setItems(data.enquiries)).catch((requestError) => setError(requestError.message));
  useEffect(() => { load(); }, []);
  async function updateStatus(id, status) {
    try { await apiRequest(`/api/admin/enquiries/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }); await load(); } catch (requestError) { setError(requestError.message); }
  }
  return (
    <section className="admin-page"><div className="admin-page__heading"><div><p className="eyebrow">New conversations</p><h1>Enquiries</h1></div></div>{error && <p className="form-error" role="alert">{error}</p>}<div className="admin-card-list">{items.map((item) => <article className="admin-record" key={item.id}><div><p className="eyebrow">{item.event_type}</p><h2>{item.name}</h2><p>{item.email} · {item.phone}</p><p>{item.event_location || 'Location not set'} · {item.event_date || 'Date not set'}</p><blockquote>{item.message}</blockquote></div><select className="admin-status-select" value={item.status} onChange={(event) => updateStatus(item.id, event.target.value)}>{statuses.map((status) => <option key={status}>{status}</option>)}</select></article>)}</div>{!items.length && <p className="admin-empty">No enquiries received.</p>}</section>
  );
}
