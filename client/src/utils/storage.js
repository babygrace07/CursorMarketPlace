const TOKEN_KEY = 'cm_token';
const USER_KEY = 'cm_user';

const parseJSON = (value, fallbackValue) => {
  if (!value) return fallbackValue;
  try {
    return JSON.parse(value);
  } catch {
    return fallbackValue;
  }
};

export const storage = {
  getToken() {
    return localStorage.getItem(TOKEN_KEY) || '';
  },
  setToken(token) {
    if (!token) return;
    localStorage.setItem(TOKEN_KEY, token);
  },
  getUser() {
    return parseJSON(localStorage.getItem(USER_KEY), null);
  },
  setUser(user) {
    if (!user) return;
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  },
  clearAuth() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },
};
