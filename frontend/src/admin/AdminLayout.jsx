import { NavLink, Outlet } from 'react-router-dom';
import { useAdminAuth } from './AdminAuthContext.jsx';

export default function AdminLayout() {
  const { admin, logout } = useAdminAuth();
  return (
    <main className="admin-shell">
      <aside className="admin-sidebar">
        <NavLink className="admin-brand" to="/admin"><span>V</span><div>VELORA<small>EVENTS ADMIN</small></div></NavLink>
        <nav className="admin-nav" aria-label="Admin navigation">
          <NavLink end to="/admin">Dashboard</NavLink>
          <NavLink to="/admin/bookings">Bookings</NavLink>
          <NavLink to="/admin/enquiries">Enquiries</NavLink>
          <NavLink to="/admin/customers">Customers</NavLink>
          <NavLink to="/admin/messages">Messages</NavLink>
          <NavLink to="/admin/content">Services & Packages</NavLink>
          <NavLink to="/admin/gallery">Gallery</NavLink>
        </nav>
        <div className="admin-account"><span>{admin?.name}</span><button type="button" onClick={logout}>Sign out</button></div>
      </aside>
      <div className="admin-main"><Outlet /></div>
    </main>
  );
}
