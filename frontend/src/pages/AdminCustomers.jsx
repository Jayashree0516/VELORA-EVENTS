import { useEffect, useState } from 'react';
import { apiRequest } from '../api.js';

export default function AdminCustomers() {
  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { apiRequest('/api/admin/customers').then((data) => setItems(data.customers)).catch((requestError) => setError(requestError.message)); }, []);
  async function openCustomer(id) {
    try { setSelected(await apiRequest(`/api/admin/customers/${id}`)); } catch (requestError) { setError(requestError.message); }
  }
  return (
    <section className="admin-page"><div className="admin-page__heading"><div><p className="eyebrow">Relationships</p><h1>Customers</h1></div></div>{error && <p className="form-error" role="alert">{error}</p>}<div className="admin-split"><div className="admin-panel"><table><thead><tr><th>Customer</th><th>Enquiries</th><th>Bookings</th></tr></thead><tbody>{items.map((item) => <tr key={item.id} onClick={() => openCustomer(item.id)}><td><strong>{item.name}</strong><small>{item.email}<br />{item.phone}</small></td><td>{item.enquiry_count}</td><td>{item.booking_count}</td></tr>)}</tbody></table></div>{selected && <article className="admin-panel"><p className="eyebrow">Customer history</p><h2>{selected.customer.name}</h2><p>{selected.customer.email}<br />{selected.customer.phone}</p><h3>Enquiries</h3>{selected.enquiries.map((item) => <p key={item.id}>{item.event_type} · {item.status}</p>) || <p>No enquiries.</p>}<h3>Bookings</h3>{selected.bookings.map((item) => <p key={item.id}>{item.event_type} · {item.status}</p>) || <p>No bookings.</p>}</article>}</div></section>
  );
}
