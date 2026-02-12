import jwtDecode from 'jwt-decode';

const STORAGE_KEY = 'token';

function base64UrlEncode(obj) {
  return btoa(JSON.stringify(obj))
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

function createToken(payload, expiresInSeconds = 3600) {
  const header = { alg: 'HS256', typ: 'JWT' };
  const exp = Math.floor(Date.now() / 1000) + expiresInSeconds;
  const body = { ...payload, exp };
  const token = `${base64UrlEncode(header)}.${base64UrlEncode(body)}.signature`;
  return token;
}

const authService = {
  async login(email, password) {
    // Mock authentication: accept a single demo user
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email === 'maheshwaridushant@gmail.com' && password === 'password') {
          const user = { name: 'Dushant kumar', email };
          const token = createToken({ user }, 3600); // 1 hour
          authService.setToken(token);
          resolve({ token, user });
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 700);
    });
  },

  setToken(token) {
    localStorage.setItem(STORAGE_KEY, token);
  },

  getToken() {
    return localStorage.getItem(STORAGE_KEY);
  },

  removeToken() {
    localStorage.removeItem(STORAGE_KEY);
  },

  logout() {
    authService.removeToken();
  },

  getUserFromToken(token) {
    if (!token) return null;
    try {
      const decoded = jwtDecode(token);
      return decoded.user || null;
    } catch (e) {
      return null;
    }
  },

  isTokenExpired(token) {
    if (!token) return true;
    try {
      const decoded = jwtDecode(token);
      if (!decoded.exp) return true;
      return decoded.exp * 1000 < Date.now();
    } catch (e) {
      return true;
    }
  },
};

export default authService;
