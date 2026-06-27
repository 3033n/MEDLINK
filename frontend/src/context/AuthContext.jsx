import { createContext, useContext, useEffect, useState } from "react";
import { apiRequest } from "../lib/api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("ecours_token"));
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("ecours_user");
    return raw ? JSON.parse(raw) : null;
  });

  useEffect(() => {
    if (token) {
      localStorage.setItem("ecours_token", token);
    } else {
      localStorage.removeItem("ecours_token");
    }
  }, [token]);

  useEffect(() => {
    if (user) {
      localStorage.setItem("ecours_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("ecours_user");
    }
  }, [user]);

  const value = {
    token,
    user,
    async login(credentials) {
      const data = await apiRequest("/auth/login", {
        method: "POST",
        body: credentials
      });
      setToken(data.token);
      setUser(data.user);
      return data;
    },
    logout() {
      setToken(null);
      setUser(null);
    }
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
