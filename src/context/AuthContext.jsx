import { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChange, getCurrentUser, login as authLogin, logout as authLogout, signUp } from '../services/authService';

const AuthContext = createContext({});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check current session on mount
    getCurrentUser()
      .then((user) => setUser(user))
      .catch((error) => console.error('Error fetching user:', error))
      .finally(() => setLoading(false));

    // Listen for auth changes
    const { data: { subscription } } = onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  const login = async (email, password) => {
    const { user } = await authLogin(email, password);
    setUser(user);
    return user;
  };

  const signup = async (email, password) => {
    const { user } = await signUp(email, password);
    setUser(user);
    return user;
  };

  const logout = async () => {
    await authLogout();
    setUser(null);
  };

  const value = {
    user,
    loading,
    login,
    signup,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
