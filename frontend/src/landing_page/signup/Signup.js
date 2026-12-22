import React, { useState } from "react";

const API = process.env.REACT_APP_API_URL || "http://localhost:3003";
const DASHBOARD_URL = process.env.REACT_APP_DASHBOARD_URL || "http://localhost:3001";

const Signup = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });
  const submit = async (event) => {
    event.preventDefault(); setError(""); setBusy(true);
    try {
      const response = await fetch(`${API}/auth/signup`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not create account.");
      window.location.assign(`${DASHBOARD_URL}/?token=${encodeURIComponent(data.token)}`);
    } catch (requestError) {
      setError(requestError.message === "Failed to fetch" ? "The trading API is offline. In a second terminal, run: cd backend; npm run dev" : (requestError.message || "Could not reach the trading server."));
    }
    finally { setBusy(false); }
  };
  return <main className="container py-5"><div className="row justify-content-center"><div className="col-md-7 col-lg-5"><h1>Open your paper-trading account</h1><p className="text-muted">You’ll start with ₹1,00,000 virtual balance. No real money is used.</p><form className="card p-4 shadow-sm" onSubmit={submit}><label className="form-label">Full name<input className="form-control mt-1" name="name" value={form.name} onChange={update} minLength="2" required /></label><label className="form-label mt-3">Email address<input className="form-control mt-1" type="email" name="email" value={form.email} onChange={update} required /></label><label className="form-label mt-3">Password<input className="form-control mt-1" type="password" name="password" value={form.password} onChange={update} minLength="8" required /></label>{error && <p className="text-danger small mt-3 mb-0" role="alert">{error}</p>}<button className="btn btn-primary mt-4" type="submit" disabled={busy}>{busy ? "Creating account…" : "Create account"}</button></form><p className="small text-muted mt-3">Already registered? Open the <a href={DASHBOARD_URL}>trading dashboard</a> to log in.</p></div></div></main>;
};
export default Signup;
