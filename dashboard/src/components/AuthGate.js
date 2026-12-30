import React, { useContext } from "react";
import AuthContext from "./AuthContext";
import AuthScreen from "./AuthScreen";
const AuthGate = ({ children }) => {
  const { user, checking } = useContext(AuthContext);
  if (checking)
    return <div className="loading-screen">Loading your account…</div>;
  return user ? children : <AuthScreen />;
};
export default AuthGate;
