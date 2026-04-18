import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import http from '../api/http';
import { storage } from '../utils/storage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => storage.getToken());
  const [user, setUser] = useState(() => storage.getUser());
  const [isLoading, setIsLoading] = useState(false);

  const saveAuth = useCallback((nextToken, nextUser) => {
    setToken(nextToken);
    setUser(nextUser);
    storage.setToken(nextToken);
    storage.setUser(nextUser);
  }, []);

  const clearAuth = useCallback(() => {
    setToken('');
    setUser(null);
    storage.clearAuth();
  }, []);

  const register = useCallback(async (payload) => {
    setIsLoading(true);
    try {
      const { data } = await http.post('/auth/register', payload);
      saveAuth(data.token, data.user);
      return data;
    } finally {
      setIsLoading(false);
    }
  }, [saveAuth]);

  const login = useCallback(async (payload) => {
    setIsLoading(true);
    try {
      const { data } = await http.post('/auth/login', payload);
      saveAuth(data.token, data.user);
      return data;
    } finally {
      setIsLoading(false);
    }
  }, [saveAuth]);

  const logout = useCallback(() => {
    clearAuth();
  }, [clearAuth]);

  const refreshMe = useCallback(async () => {
    const existingToken = storage.getToken();
    if (!existingToken) {
      clearAuth();
      return;
    }

    setIsLoading(true);
    try {
      const { data } = await http.get('/auth/me', {
        headers: { Authorization: `Bearer ${existingToken}` },
      });
      saveAuth(existingToken, data.user);
    } catch {
      clearAuth();
    } finally {
      setIsLoading(false);
    }
  }, [clearAuth, saveAuth]);

  useEffect(() => {
    if (token && !user) {
      refreshMe();
    }
  }, [token, user, refreshMe]);

  const value = useMemo(
    () => ({
      token,
      user,
      isLoading,
      isAuthenticated: Boolean(token),
      isAdmin: user?.role === 'admin',
      register,
      login,
      logout,
      refreshMe,
    }),
    [token, user, isLoading, register, login, logout, refreshMe],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }

  return context;
}
