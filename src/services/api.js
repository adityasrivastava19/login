const API_BASE = 'http://localhost:5000/api';

const request = async (endpoint, method = 'GET', body = null) => {
    const options = {
        method,
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include', // send/receive cookies
    };

    if (body) {
        options.body = JSON.stringify(body);
    }

    const res = await fetch(`${API_BASE}${endpoint}`, options);
    const data = await res.json();

    if (!res.ok) {
        throw new Error(data.message || 'Something went wrong');
    }

    return data;
};

// ── Auth API calls ──────────────────────────────────────────
export const apiRegister = (name, email, password) =>
    request('/auth/register', 'POST', { name, email, password });

export const apiLogin = (email, password) =>
    request('/auth/login', 'POST', { email, password });

export const apiLogout = () => request('/auth/logout', 'POST');

export const apiGetMe = () => request('/auth/me');
