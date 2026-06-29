import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  // If no user session exists in memory, don't show the nav menu
  if (!user) return null;

  const handleLogout = () => {
    localStorage.clear(); // Clear all user tokens and records
    navigate("/login");   // Redirect back to login page
    window.location.reload(); // Hard refresh to clear cached state hooks
  };

  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "15px 30px",
      background: "#2c3e50",
      color: "#fff",
      fontFamily: "sans-serif"
    }}>
      {/* App Brand Title Logo */}
      <Link to="/dashboard" style={{ color: "#fff", textDecoration: "none", fontSize: "20px", fontWeight: "bold" }}>
        🎒 TravelBuddy
      </Link>
      
      {/* Hyperlink Menu List */}
      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        <Link to="/dashboard" style={{ color: "#fff", textDecoration: "none", fontWeight: "500" }}>Dashboard</Link>
        <Link to="/explore" style={{ color: "#fff", textDecoration: "none", fontWeight: "500" }}>Explore</Link>
        <Link to="/create-trip" style={{ color: "#fff", textDecoration: "none", fontWeight: "500" }}>Create Trip</Link>
        <Link to="/my-trips" style={{ color: "#fff", textDecoration: "none", fontWeight: "500" }}>My Trips</Link>
        <Link to="/my-requests" style={{ color: "#fff", textDecoration: "none", fontWeight: "500" }}>Requests</Link>
        <Link to="/chat" style={{ color: "#fff", textDecoration: "none", fontWeight: "500" }}>Chat</Link>
        <Link to="/profile" style={{ color: "#fff", textDecoration: "none", fontWeight: "500" }}>👤 Profile</Link>
        
        {/* Red Logout Action Button */}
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
  );
}

export default Navbar;
