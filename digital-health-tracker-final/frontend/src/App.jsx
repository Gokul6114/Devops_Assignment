import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Dashboard from "./pages/Dashboard";
import Emergency from "./pages/Emergency";
import HealthProfile from "./pages/HealthProfile";
import FormPage from "./pages/FormPage";
import SignupPage from "./pages/SignupPage";
import LoginPage from "./pages/LoginPage";

import "./styles/App.css";

// Navbar component
function Navbar({ loggedInUser }) {
  const location = useLocation();
  const hideNavbarPaths = ["/", "/signup", "/login"];

  if (hideNavbarPaths.includes(location.pathname)) return null;

  return (
    <nav className="navbar">
      <div className="navbar-logo">🩵 HealthTracker</div>
      <ul className="navbar-links">
        <li>
          <Link to="/home">Home</Link>
        </li>
        <li>
          <Link to="/about">About</Link>
        </li>
        <li>
          <Link to="/dashboard">Dashboard</Link>
        </li>
        <li>
          <Link to="/emergency">Emergency</Link>
        </li>
      </ul>
      <div className="navbar-actions">
        {loggedInUser && <span className="navbar-username">{loggedInUser}</span>}
        <Link to="/form">
          <button className="btn-secondary">+ Add Record</button>
        </Link>
      </div>
    </nav>
  );
}

function App() {
  const [loggedInUser, setLoggedInUser] = useState("");

  return (
    <Router>
      <Navbar loggedInUser={loggedInUser} />

      <div className="main-content">
        <Routes>
          {/* Default Signup Page */}
          <Route path="/" element={<SignupPage />} />

          {/* Other Pages */}
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/emergency" element={<Emergency />} />
          <Route path="/health" element={<HealthProfile />} />
          <Route path="/form" element={<FormPage />} />

          {/* Auth Pages */}
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/login" element={<LoginPage setLoggedInUser={setLoggedInUser} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
