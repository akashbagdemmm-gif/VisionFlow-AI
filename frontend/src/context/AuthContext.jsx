import { createContext, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('vf_token'));

  const value = useMemo(() => ({
    token,
    setToken: (nextToken) => {
      if (nextToken) {
        localStorage.setItem('vf_token', nextToken);
      } else {
        localStorage.removeItem('vf_token');
      }
      setToken(nextToken);
    },
    logout: () => {
      localStorage.removeItem('vf_token');
      setToken(null);
    }
  }), [token]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
