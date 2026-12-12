import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAdminAuth } from './AdminAuthContext.jsx';

export default function ProtectedRoute() {
  const { admin, loading } = useAdminAuth();
  const location = useLocation();
  if (loading) return <div className="admin-loading">Loading admin area...</div>;
  if (!admin) return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  return <Outlet />;
}
