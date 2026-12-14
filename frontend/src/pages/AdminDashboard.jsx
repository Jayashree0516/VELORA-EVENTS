import { useCallback, useEffect, useState } from 'react';
import { apiRequest } from '../api.js';

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await apiRequest('/api/admin/dashboard');
      if (!response?.stats || !Array.isArray(response.recentBookings) || !Array.isArray(response.recentEnquiries)) {
        throw new Error('The dashboard returned an unexpected response.');
      }
      setData(response);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
    window.addEventListener('focus', loadDashboard);
    return () => window.removeEventListener('focus', loadDashboard);
  }, [loadDashboard]);

  if (!data && loading) return <section className="admin-page"><p>Loading dashboard...</p></section>;
  if (!data) return <section className="admin-page"><p className="form-error" role="alert">{error}</p></section>;

  const stats = [
    ['Total bookings', data.stats.bookings],
    ['Pending bookings', data.stats.pendingBookings],
    ['Total enquiries', data.stats.enquiries],
    ['Pending enquiries', data.stats.pendingEnquiries],
    ['Total customers', data.stats.customers],
    ['Unread messages', data.stats.unreadMessages],
  ];

  return (
    <section className="admin-page">
      <div className="admin-page__heading"><div><p className="eyebrow">Overview</p><h1>Good evening.</h1></div></div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="admin-stat-grid">{stats.map(([label, value]) => <article key={label}><span>{label}</span><strong>{value}</strong></article>)}</div>
      <div className="admin-table-grid">
        <article className="admin-panel"><h2>Recent bookings</h2>{data.recentBookings.length ? <table><thead><tr><th>Event</th><th>Date</th><th>Status</th></tr></thead><tbody>{data.recentBookings.map((item) => <tr key={item.id}><td>{item.event_type}</td><td>{item.event_date || 'Not set'}</td><td><span className={`status status--${item.status.toLowerCase()}`}>{item.status}</span></td></tr>)}</tbody></table> : <p>No bookings yet.</p>}</article>
        <article className="admin-panel"><h2>Recent enquiries</h2>{data.recentEnquiries.length ? <table><thead><tr><th>Event</th><th>Location</th><th>Status</th></tr></thead><tbody>{data.recentEnquiries.map((item) => <tr key={item.id}><td>{item.event_type}</td><td>{item.event_location || 'Not set'}</td><td><span className={`status status--${item.status.toLowerCase()}`}>{item.status}</span></td></tr>)}</tbody></table> : <p>No enquiries yet.</p>}</article>
      </div>
    </section>
  );
}
