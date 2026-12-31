import React, { useContext } from "react";
import AuthContext from "./AuthContext";
import AuthScreen from "./AuthScreen";

const AuthGate = ({ children }) => {
  const { user, checking } = useContext(AuthContext);
  if (checking) {
    return (
      <div className="loading-screen">
        <div className="loading-state">
          <img src="/spool.svg" alt="" className="loading-spool" />
          <p>Loading your account…</p>
        </div>
      </div>
    );
  }
  return user ? children : <AuthScreen />;
};

export default AuthGate;
