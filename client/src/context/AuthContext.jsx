import { createContext, useContext, useEffect, useState } from 'react';
import { authApi } from '../api';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);
export function AuthProvider({ children }) {
  const [user, setUser] = useState();
  useEffect(() => { authApi.me().then(setUser).catch(() => setUser(null)); }, []);
  const value = {
    user,
    login: async (data) => setUser(await authApi.login(data)),
    register: async (data) => setUser(await authApi.register(data)),
    logout: async () => { await authApi.logout(); setUser(null); },
    expire: () => setUser(null),
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
