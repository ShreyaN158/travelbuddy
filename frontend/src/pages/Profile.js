import { useEffect, useState } from "react";
import axios from "axios";

function Profile() {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [bio, setBio] = useState("");

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser(storedUser);
      setName(storedUser.name || "");
      setEmail(storedUser.email || "");
      setBio(storedUser.bio || "");
    }
  }, []);

  const handleSave = async () => {
    try {
      // Connects to the route we added in authRoutes.js
      // Change the port (e.g., 5000) to match your backend port configuration
      const res = await axios.put("http://localhost:5000/api/auth/update-profile", {
        userId: user._id,
        name,
        email,
        bio,
      });

      if (res.data.user) {
        // 1. Update the local view state
        setUser(res.data.user);
        // 2. Overwrite localStorage so changes stay after refreshing the tab
        localStorage.setItem("user", JSON.stringify(res.data.user));
        // 3. Exit editing mode
        setIsEditing(false);
        alert("Profile updated successfully!");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to update profile.");
    }
  };

  if (!user) {
    return <h2>Loading...</h2>;
  }

  return (
    <div style={{ padding: "30px" }}>
      <h1>👤 My Profile</h1>

      <div
        style={{
          maxWidth: "500px",
          padding: "20px",
          border: "1px solid #ddd",
          borderRadius: "12px",
          marginTop: "20px",
          backgroundColor: "#f9f9f9",
        }}
      >
        {/* Name Field */}
        <div style={{ marginBottom: "15px" }}>
          <strong>Name:</strong>
          {isEditing ? (
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ width: "100%", padding: "8px", marginTop: "5px" }}
            />
          ) : (
            <p style={{ margin: "5px 0 0 0" }}>{user.name}</p>
          )}
        </div>

        {/* Email Field */}
        <div style={{ marginBottom: "15px" }}>
          <strong>Email:</strong>
          {isEditing ? (
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ width: "100%", padding: "8px", marginTop: "5px" }}
            />
          ) : (
            <p style={{ margin: "5px 0 0 0" }}>{user.email}</p>
          )}
        </div>

        {/* Bio Field */}
        <div style={{ marginBottom: "15px" }}>
          <strong>Bio:</strong>
          {isEditing ? (
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              style={{ width: "100%", padding: "8px", marginTop: "5px", height: "80px" }}
            />
          ) : (
            <p style={{ margin: "5px 0 0 0" }}>{user.bio || "No bio added yet."}</p>
          )}
        </div>

        {/* Action Buttons */}
        <div style={{ marginTop: "20px" }}>
          {isEditing ? (
            <>
              <button
                onClick={handleSave}
                style={{
                  padding: "10px 20px",
                  backgroundColor: "green",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  marginRight: "10px",
                }}
              >
                Save
              </button>
              <button
                onClick={() => setIsEditing(false)}
                style={{
                  padding: "10px 20px",
                  backgroundColor: "gray",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              style={{
                padding: "10px 20px",
                backgroundColor: "#007bff",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Edit Profile
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;
