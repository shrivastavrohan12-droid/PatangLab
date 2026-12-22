import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./index.css";
import Home from "./components/Home";
import { AuthProvider } from "./components/AuthContext";
import AuthGate from "./components/AuthGate";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <AuthProvider><BrowserRouter><Routes><Route path="/*" element={<AuthGate><Home /></AuthGate>} /></Routes></BrowserRouter></AuthProvider>
  </React.StrictMode>
);
