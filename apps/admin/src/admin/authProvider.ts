import { AuthProvider } from 'react-admin';

// Im Browser immer /api nutzen (Proxy), damit kein direkter Aufruf von localhost:4000
const getApiBase = () => (typeof window !== 'undefined' ? '/api' : (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'));
const TOKEN_KEY = 'headmin_token';

export const authProvider: AuthProvider = {
  async login(params) {
    const url = `${getApiBase()}/auth/login`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email: params.username, password: params.password })
    });

    let json: { token?: string; error?: string; details?: string } = {};
    try {
      json = await res.json();
    } catch {
      json = { error: 'Ungültige Antwort vom Server' };
    }

    if (!res.ok) {
      if (res.status === 404) {
        throw new Error('Login-Route nicht gefunden. Läuft die API? (z. B. im Ordner apps/api: pnpm dev)');
      }
      if (res.status === 502) {
        throw new Error(json?.details || json?.error || 'API nicht erreichbar. Bitte API starten (apps/api).');
      }
      throw new Error(json?.error || 'Login fehlgeschlagen');
    }

    if (json.token && typeof window !== 'undefined') {
      window.localStorage.setItem(TOKEN_KEY, json.token);
    }
  },

  async logout() {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(TOKEN_KEY);
    }
  },

  async checkAuth() {
    if (typeof window === 'undefined') {
      return Promise.reject();
    }
    return window.localStorage.getItem(TOKEN_KEY) ? Promise.resolve() : Promise.reject();
  },

  async getIdentity() {
    const token = typeof window !== 'undefined' ? window.localStorage.getItem(TOKEN_KEY) : null;
    if (!token) {
      throw new Error('No token');
    }

    const res = await fetch(`${getApiBase()}/auth/me`, {
      headers: { authorization: `Bearer ${token}` }
    });
    const json = await res.json();
    if (!res.ok) {
      throw new Error(json?.error || 'Unauthorized');
    }

    return {
      id: json.user?.id || 'me',
      fullName: json.user?.email || 'user'
    };
  },

  async getPermissions() {
    return [];
  },

  checkError() {
    return Promise.resolve();
  }
};
