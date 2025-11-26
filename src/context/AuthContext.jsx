import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // ← Adicionar estado de loading

  useEffect(() => {
    const raw = localStorage.getItem('user');
    console.log('DEBUG - Raw user from localStorage:', raw); // ← Debug
    
    if (raw) {
      try {
        const userData = JSON.parse(raw);
        console.log('DEBUG - User data parsed:', userData); // ← Debug
        setUser(userData);
      } catch (e) {
        console.error('DEBUG - Error parsing user from localStorage:', e);
        localStorage.removeItem('user'); // ← Limpa dados corrompidos
      }
    }
    
    setLoading(false); // ← Finaliza o loading
  }, []);

  const login = (u) => {
    console.log('DEBUG - Login called with:', u); // ← Debug
    localStorage.setItem('user', JSON.stringify(u));
    setUser(u);
  };

  const logout = () => {
    console.log('DEBUG - Logout called'); // ← Debug
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}