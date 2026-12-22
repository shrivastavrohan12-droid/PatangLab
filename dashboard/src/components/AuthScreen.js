import React, { useContext, useState } from "react";
import api from "../api";
import AuthContext from "./AuthContext";

const AuthScreen = () => {
  const { login } = useContext(AuthContext);
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (event) => { event.preventDefault(); setBusy(true); setError(""); try { const { data } = await api.post(mode === "login" ? "/auth/login" : "/auth/signup", form); login(data); } catch (requestError) { setError(requestError.response?.data?.error || "Unable to reach the trading server."); } finally { setBusy(false); } };
  return <main className="auth-shell"><section className="auth-card"><div className="auth-brand">KITE<span>PAPER</span></div><h1>{mode === "login" ? "Welcome back" : "Create your paper-trading account"}</h1><p>₹1,00,000 virtual balance. No real money is involved.</p><form onSubmit={submit}>{mode === "signup" && <label>Name<input required minLength="2" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>}<label>Email<input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label><label>Password<input type="password" minLength="8" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>{error && <p className="auth-error">{error}</p>}<button disabled={busy}>{busy ? "Please wait…" : mode === "login" ? "Log in" : "Create account"}</button></form><button className="auth-switch" onClick={() => { setMode(mode === "login" ? "signup" : "login"); setError(""); }}>{mode === "login" ? "New here? Create an account" : "Already have an account? Log in"}</button></section></main>;
};
export default AuthScreen;
