import React, { useContext, useState } from "react";
import api from "../api";
import { SITE_URL } from "../config";
import AuthContext from "./AuthContext";

const getInitialMode = () =>
  new URLSearchParams(window.location.search).get("mode") === "signup"
    ? "signup"
    : "login";

const AuthScreen = () => {
  const { login } = useContext(AuthContext);
  const [mode, setMode] = useState(getInitialMode);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const { data } = await api.post(
        mode === "login" ? "/auth/login" : "/auth/signup",
        form
      );
      login(data);
    } catch (requestError) {
      setError(
        requestError.response?.data?.error ||
          "Unable to reach the trading server."
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="auth-shell">
      <section className="auth-card">
        <div className="auth-brand">
          Kite<span>Paper</span>
        </div>
        <h1>
          {mode === "login"
            ? "Welcome back"
            : "Create your paper-trading account"}
        </h1>
        <p>₹1,00,000 virtual balance. No real money is involved.</p>
        <form onSubmit={submit}>
          {mode === "signup" && (
            <label>
              Name
              <input
                required
                minLength="2"
                maxLength="80"
                autoComplete="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </label>
          )}
          <label>
            Email
            <input
              type="email"
              required
              autoComplete="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </label>
          <label>
            Password
            <input
              type="password"
              minLength="8"
              required
              autoComplete={
                mode === "login" ? "current-password" : "new-password"
              }
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </label>
          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}
          <button type="submit" disabled={busy}>
            {busy
              ? "Please wait…"
              : mode === "login"
                ? "Log in"
                : "Create account"}
          </button>
        </form>
        <div className="auth-links">
          <button
            type="button"
            className="auth-switch"
            onClick={() => {
              setMode(mode === "login" ? "signup" : "login");
              setError("");
            }}
          >
            {mode === "login"
              ? "New here? Create an account"
              : "Already have an account? Log in"}
          </button>
          <a className="auth-back-link" href={SITE_URL}>
            <span aria-hidden="true">&larr;</span> Back to website
          </a>
        </div>
      </section>
    </main>
  );
};

export default AuthScreen;
