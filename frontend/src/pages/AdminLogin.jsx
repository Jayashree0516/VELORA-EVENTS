import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAdminAuth } from '../admin/AdminAuthContext.jsx';

export default function AdminLogin() {
  const { admin, login } = useAdminAuth();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  if (admin) return <Navigate to="/admin" replace />;

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setLoading(true);
    const form = new FormData(event.currentTarget);
    try {
      await login(form.get('email'), form.get('password'));
      navigate(location.state?.from || '/admin', { replace: true });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="admin-login">
      <form className="admin-login__card" onSubmit={handleSubmit}>
        <div className="admin-brand admin-brand--login"><span>V</span><div>VELORA<small>EVENTS ADMIN</small></div></div>
        <p className="eyebrow">Secure administration</p>
        <h1>Welcome back.</h1>
        {error && <p className="form-error" role="alert">{error}</p>}
        <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
        <label>Password<input name="password" type="password" autoComplete="current-password" required /></label>
        <button className="button button--primary" type="submit" disabled={loading}>{loading ? 'Signing in...' : 'Sign in'}<span aria-hidden="true">→</span></button>
      </form>
    </main>
  );
}
