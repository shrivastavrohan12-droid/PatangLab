import React, { createContext, useEffect, useState } from "react";
import api from "../api";

const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  useEffect(() => {
    const incomingToken = new URLSearchParams(window.location.search).get("token");
    if (incomingToken) {
      localStorage.setItem("paper_trading_token", incomingToken);
      window.history.replaceState({}, document.title, window.location.pathname);
    }
    if (!localStorage.getItem("paper_trading_token")) return setChecking(false);
    api.get("/auth/me").then(({ data }) => setUser(data.user)).catch(() => localStorage.removeItem("paper_trading_token")).finally(() => setChecking(false));
  }, []);
  const login = ({ token, user: nextUser }) => { localStorage.setItem("paper_trading_token", token); setUser(nextUser); };
  const logout = () => { localStorage.removeItem("paper_trading_token"); setUser(null); };
  return <AuthContext.Provider value={{ user, checking, login, logout }}>{children}</AuthContext.Provider>;
};
export default AuthContext;
