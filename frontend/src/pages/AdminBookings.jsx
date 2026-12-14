import { useEffect, useState } from 'react';
import { apiRequest } from '../api.js';
const statuses = ['Pending', 'Confirmed', 'Rejected', 'Completed'];

function formatEventDate(value) {
  if (!value) return 'Not set';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export default function AdminBookings() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');
  const load = () => apiRequest('/api/admin/bookings').then((data) => {
    setItems(data.bookings);
    setError('');
  }).catch((requestError) => setError(requestError.message));
  useEffect(() => { load(); }, []);
  async function updateStatus(id, status) {
    try {
      await apiRequest(`/api/admin/bookings/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) });
      await load();
    } catch (requestError) {
      setError(requestError.message);
    }
  }
  return (
    <section className="admin-page"><div className="admin-page__heading"><div><p className="eyebrow">Operations</p><h1>Bookings</h1></div></div>{error && <p className="form-error" role="alert">{error}</p>}<div className="admin-panel admin-panel--full"><table><thead><tr><th>Customer</th><th>Event</th><th>Date</th><th>Guests</th><th>Package</th><th>Budget</th><th>Special requests</th><th>Status</th></tr></thead><tbody>{items.map((item) => <tr key={item.id}><td><strong>{item.name}</strong><small>{item.email}<br />{item.phone}</small></td><td>{item.event_type}<small>{item.event_location || 'Location not set'}</small></td><td>{formatEventDate(item.event_date)}</td><td>{item.guest_count || '—'}</td><td>{item.package_title || '—'}</td><td>{item.budget || '—'}</td><td>{item.notes || '—'}</td><td><select className="admin-status-select" value={item.status} onChange={(event) => updateStatus(item.id, event.target.value)}>{statuses.map((status) => <option key={status}>{status}</option>)}</select></td></tr>)}</tbody></table>{!items.length && <p className="admin-empty">No bookings received.</p>}</div></section>
  );
}
