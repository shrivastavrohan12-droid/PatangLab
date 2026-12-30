import React, { createContext, useCallback, useEffect, useState } from "react";
import api from "../api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);

  const logout = useCallback(() => {
    localStorage.removeItem("paper_trading_token");
    setUser(null);
  }, []);

  useEffect(() => {
    const handleUnauthorized = () => setUser(null);
    window.addEventListener("paper-trading:unauthorized", handleUnauthorized);
    return () =>
      window.removeEventListener(
        "paper-trading:unauthorized",
        handleUnauthorized
      );
  }, []);

  useEffect(() => {
    if (!localStorage.getItem("paper_trading_token")) {
      setChecking(false);
      return;
    }
    api
      .get("/auth/me")
      .then(({ data }) => setUser(data.user))
      .catch(() => localStorage.removeItem("paper_trading_token"))
      .finally(() => setChecking(false));
  }, []);

  const login = useCallback(({ token, user: nextUser }) => {
    localStorage.setItem("paper_trading_token", token);
    setUser(nextUser);
  }, []);

  return (
    <AuthContext.Provider value={{ user, checking, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
