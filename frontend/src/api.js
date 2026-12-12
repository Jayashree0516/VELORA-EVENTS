const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:5000';

export async function apiRequest(path, options = {}) {
  const token = localStorage.getItem('velora_admin_token');
  const headers = { ...(options.headers || {}) };
  if (!(options.body instanceof FormData)) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const data = await response.json().catch(() => ({ message: 'The server returned an unreadable response.' }));
  if (!response.ok) throw new Error(data.message || 'The request could not be completed.');
  return data;
}

export { API_BASE };
