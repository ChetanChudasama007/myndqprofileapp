import React, { createContext, useContext, useEffect, useRef, useState, useMemo } from 'react';

type BackendUser = {
  id: string;
  email: string;
  fullName?: string;
  avatarUrl?: string;
};

type AuthContextType = {
  user: BackendUser | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  getProfileMe: () => Promise<any>;
  getProfileById: (userId: string) => Promise<any>;
  createProfile: (profileData: any) => Promise<any>;
  updateProfile: (profileData: any) => Promise<any>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
};

export const AuthProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [user, setUser] = useState<BackendUser | null>(null);
  const [loading, setLoading] = useState(true);
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL as string;
  const didLoadRef = useRef(false);

  useEffect(() => {
    const loadUser = async () => {
      try {
        if (!API_BASE_URL) throw new Error('Missing VITE_API_BASE_URL');
        const res = await fetch(`${API_BASE_URL}/api/auth/me`, { credentials: 'include' });
        if (res.ok) {
          const body = await res.json();
          setUser(body.user ?? null);
        } else {
          setUser(null);
        }
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    // Avoid duplicate fetches in React StrictMode and repeated mounts
    if (didLoadRef.current) return;
    didLoadRef.current = true;
    void loadUser();
  }, [API_BASE_URL]);

  const signInWithGoogle = async () => {
    if (!API_BASE_URL) throw new Error('Missing VITE_API_BASE_URL');
    window.location.href = `${API_BASE_URL}/api/auth/google`;
    // return Promise.resolve();
  };

  const signOut = async () => {
    if (!API_BASE_URL) throw new Error('Missing VITE_API_BASE_URL');
    try {
      await fetch(`${API_BASE_URL}/api/auth/signout`, { method: 'POST', credentials: 'include' });
    } finally {
      setUser(null);
    }
  };

  const getProfileMe = async () => {
    if (!API_BASE_URL) throw new Error('Missing VITE_API_BASE_URL');
    // Return cached user if already loaded
    if (user) return { user };
    const res = await fetch(`${API_BASE_URL}/api/auth/me`, { credentials: 'include' });
    if (!res.ok) throw new Error('Failed to load profile');
    const body = await res.json();
    return body;
  };

  const getProfileById = async (userId: string) => {
    if (!API_BASE_URL) throw new Error('Missing VITE_API_BASE_URL');
    const res = await fetch(`${API_BASE_URL}/api/profile/${encodeURIComponent(userId)}`, { credentials: 'include' });
    if (!res.ok) throw new Error('Failed to load profile');
    return await res.json();
  };

  const createProfile = async (_: any) => {
    throw new Error('Not implemented on frontend. Use backend endpoint when available.');
  };

  const updateProfile = async (_: any) => {
    throw new Error('Not implemented on frontend. Use backend endpoint when available.');
  };

  const value = useMemo(() => ({
    user,
    loading,
    signInWithGoogle,
    signOut,
    getProfileMe,
    getProfileById,
    createProfile,
    updateProfile,
  }), [user, loading]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};


