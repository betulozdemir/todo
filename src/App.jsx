import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Auth from "./components/Auth.jsx";
import Todos from "./components/Todos.jsx";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "./firebase.js";

export default function App() {
  const [user, loading] = useAuthState(auth);

  if (loading) return <p>Yükleniyor...</p>;

  return (
    <Router>
      <Routes>
        <Route path="/" element={user ? <Navigate to="/todos" /> : <Auth />} />
        <Route path="/todos" element={user ? <Todos /> : <Navigate to="/" />} />
      </Routes>
    </Router>
  );
}
