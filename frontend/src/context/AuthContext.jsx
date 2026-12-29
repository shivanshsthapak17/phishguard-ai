import { useEffect, useState } from "react";
import AuthContext from "./authStore";
import { getCurrentUser, loginUser, registerUser } from "../api/auth";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const login = async (credentials) => {
    const response = await loginUser(credentials);
    const { access_token: token, user: loggedInUser } = response.data.data;
    localStorage.setItem("token", token);
    setUser(loggedInUser);
  };

  const register = (data) => registerUser(data);
  const logout = () => { localStorage.removeItem("token"); setUser(null); };

  useEffect(() => {
    const checkAuth = async () => {
      if (!localStorage.getItem("token")) { setLoading(false); return; }
      try { setUser((await getCurrentUser()).data.data); } catch { logout(); } finally { setLoading(false); }
    };
    checkAuth();
  }, []);

  return <AuthContext.Provider value={{ user, loading, login, register, logout }}>{children}</AuthContext.Provider>;
}
