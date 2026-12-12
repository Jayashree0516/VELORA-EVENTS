import { useEffect, useState } from 'react';
import { apiRequest } from '../api.js';

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    apiRequest('/api/admin/dashboard').then(setData).catch((requestError) => setError(requestError.message));
  }, []);
  if (error) return <section className="admin-page"><p className="form-error" role="alert">{error}</p></section>;
  if (!data) return <section className="admin-page"><p>Loading dashboard...</p></section>;
  const stats = [
    ['Customers', data.stats.customers],
    ['Pending bookings', data.stats.pendingBookings],
    ['Pending enquiries', data.stats.pendingEnquiries],
    ['Unread messages', data.stats.unreadMessages],
  ];
  return (
    <section className="admin-page">
      <div className="admin-page__heading"><div><p className="eyebrow">Overview</p><h1>Good evening.</h1></div></div>
      <div className="admin-stat-grid">{stats.map(([label, value]) => <article key={label}><span>{label}</span><strong>{value}</strong></article>)}</div>
      <div className="admin-table-grid">
        <article className="admin-panel"><h2>Recent bookings</h2>{data.recentBookings.length ? <table><thead><tr><th>Event</th><th>Date</th><th>Status</th></tr></thead><tbody>{data.recentBookings.map((item) => <tr key={item.id}><td>{item.event_type}</td><td>{item.event_date || 'Not set'}</td><td><span className={`status status--${item.status.toLowerCase()}`}>{item.status}</span></td></tr>)}</tbody></table> : <p>No bookings yet.</p>}</article>
        <article className="admin-panel"><h2>Recent enquiries</h2>{data.recentEnquiries.length ? <table><thead><tr><th>Event</th><th>Location</th><th>Status</th></tr></thead><tbody>{data.recentEnquiries.map((item) => <tr key={item.id}><td>{item.event_type}</td><td>{item.event_location || 'Not set'}</td><td><span className={`status status--${item.status.toLowerCase()}`}>{item.status}</span></td></tr>)}</tbody></table> : <p>No enquiries yet.</p>}</article>
      </div>
    </section>
  );
}
