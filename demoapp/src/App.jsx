import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/login/Login";
import Register from "./pages/register/Register";
import ForgotPassword from "./pages/forgotPassword/ForgotPassword";
import Dashboard from "./pages/dashboard/Dashboard";
import { useState, useEffect } from "react";
import PageNotFound from "./pages/errorPage/PageNotFound";
import { isToken } from "./services/authServices.js";
import { logoutUser } from "./services/authServices.js";
import Header from './pages/header/Header.jsx'
import AdminDashboard from "./pages/admin/adminDashboard.jsx";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [user, setUser] = useState(null);

  const handleLogout = async () => {
    try {
      await logoutUser();
      setIsLoggedIn(false);
    } catch (error) {
      console.error("Logout failed", error);
    }
  };
  useEffect(() => {
    const restoreSession = async () => {
      try {
        await isToken();
        setUser(userData);
        setIsLoggedIn(true);
      } catch {
        setUser(null);
        setIsLoggedIn(false);
      } finally {
        setCheckingAuth(false);
      }
    };
    restoreSession();
  }, []);
  if (checkingAuth) {
    return <div>Loading...</div>;
  }

  return (
    <>
      {isLoggedIn && <Header user={user} onLogout={handleLogout} />}
      <Routes>
        <Route path="/" element={isLoggedIn ? <Navigate to="/dashboard" /> : <Login onLogin={() => setIsLoggedIn(true)} />} />
        <Route path="/login" element={isLoggedIn ? <Navigate to="/dashboard" /> : <Login onLogin={() => setIsLoggedIn(true)} />} />
        <Route path="/register" element={isLoggedIn ? <Navigate to="/dashboard" /> : <Register />} />
        <Route path="/forgot" element={<ForgotPassword />} />
        <Route path="/admin" element={user?.isAdmin ? <AdminDashboard /> : <Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={isLoggedIn ? (<Dashboard onLogout={() => setIsLoggedIn(false)} />) : (<Navigate to="/login" />)} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </>
  );
}

export default App;
