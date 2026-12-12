import { useEffect, useState } from 'react';
import { apiRequest } from '../api.js';

export default function AdminMessages() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');
  const load = () => apiRequest('/api/admin/messages').then((data) => setItems(data.messages)).catch((requestError) => setError(requestError.message));
  useEffect(() => { load(); }, []);
  async function markRead(item) {
    try { await apiRequest(`/api/admin/messages/${item.id}/read`, { method: 'PATCH', body: JSON.stringify({ isRead: !item.is_read }) }); await load(); } catch (requestError) { setError(requestError.message); }
  }
  async function remove(id) {
    if (!window.confirm('Delete this contact message?')) return;
    try { await apiRequest(`/api/admin/messages/${id}`, { method: 'DELETE' }); await load(); } catch (requestError) { setError(requestError.message); }
  }
  return (
    <section className="admin-page"><div className="admin-page__heading"><div><p className="eyebrow">Inquiries</p><h1>Contact messages</h1></div></div>{error && <p className="form-error" role="alert">{error}</p>}<div className="admin-card-list">{items.map((item) => <article className={`admin-record ${item.is_read ? '' : 'admin-record--unread'}`} key={item.id}><div><p className="eyebrow">{item.subject || 'Website message'}</p><h2>{item.name}</h2><p>{item.email} · {item.phone || 'No phone'}</p><blockquote>{item.message}</blockquote></div><div className="admin-record__actions"><button type="button" onClick={() => markRead(item)}>{item.is_read ? 'Mark unread' : 'Mark read'}</button><button type="button" className="admin-danger" onClick={() => remove(item.id)}>Delete</button></div></article>)}</div>{!items.length && <p className="admin-empty">No contact messages.</p>}</section>
  );
}
