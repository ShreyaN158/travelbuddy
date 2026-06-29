import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CreateTrip from "./pages/CreateTrip";
import ExploreTrips from "./pages/ExploreTrips";
import Profile from "./pages/Profile";
import MyTrips from "./pages/MyTrips";
import MyRequests from "./pages/MyRequests";
import Chat from "./pages/Chat";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  // Check if a user session exists in local memory
  const user = JSON.parse(localStorage.getItem("user"));

  // Fully working logout click handler
  const handleLogout = () => {
    localStorage.clear(); // Clears user details and authentication tokens
    window.location.href = "/login"; // Safely redirects and reboots app state
  };

  return (
    <BrowserRouter>
      {/* 🧭 GLOBAL NAVIGATION BAR (Only shows up on screen if the user is logged in) */}
      {user && (
        <nav style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "15px 30px",
          background: "#2c3e50",
          color: "#fff",
          fontFamily: "sans-serif"
        }}>
          <Link to="/dashboard" style={{ color: "#fff", textDecoration: "none", fontSize: "20px", fontWeight: "bold" }}>
            🎒 TravelBuddy
          </Link>
          
          <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
            <Link to="/dashboard" style={{ color: "#fff", textDecoration: "none", fontWeight: "500" }}>Dashboard</Link>
            <Link to="/explore" style={{ color: "#fff", textDecoration: "none", fontWeight: "500" }}>Explore</Link>
            <Link to="/create-trip" style={{ color: "#fff", textDecoration: "none", fontWeight: "500" }}>Create Trip</Link>
            <Link to="/my-trips" style={{ color: "#fff", textDecoration: "none", fontWeight: "500" }}>My Trips</Link>
            <Link to="/my-requests" style={{ color: "#fff", textDecoration: "none", fontWeight: "500" }}>Requests</Link>
            <Link to="/chat" style={{ color: "#fff", textDecoration: "none", fontWeight: "500" }}>Chat</Link>
            <Link to="/profile" style={{ color: "#fff", textDecoration: "none", fontWeight: "500" }}>👤 Profile</Link>
            
            <button 
              onClick={handleLogout}
              style={{
                padding: "6px 14px",
                background: "#e74c3c",
                color: "#fff",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                fontWeight: "bold",
                marginLeft: "10px"
              }}
            >
              Logout
            </button>
          </div>
        </nav>
      )}

      {/* Main App Routes Routing Layer */}
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/create-trip"
          element={
            <ProtectedRoute>
              <CreateTrip />
            </ProtectedRoute>
          }
        />

        <Route
          path="/explore"
          element={
            <ProtectedRoute>
              <ExploreTrips />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-trips"
          element={
            <ProtectedRoute>
              <MyTrips />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-requests"
          element={
            <ProtectedRoute>
              <MyRequests />
            </ProtectedRoute>
          }
        />

        <Route
          path="/chat"
          element={
            <ProtectedRoute>
              <Chat />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
