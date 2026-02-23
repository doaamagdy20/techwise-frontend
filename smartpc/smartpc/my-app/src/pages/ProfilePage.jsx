import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const ProfilePage = ({ setCurrentPage, setIsLoggedIn }) => {
  const [activeTab, setActiveTab] = useState("personal");
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const [profile, setProfile] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser
      ? JSON.parse(savedUser)
      : {
          firstName: "Shrouk",
          lastName: "Ramadan",
          email: "sr1734@fayoum.edu.eg",
          phone: "+1 (555) 123-4567",
          location: "Fayoum",
        };
  });

  const handleSave = () => {
    localStorage.setItem("user", JSON.stringify(profile));
    alert("Profile updated successfully!");
  };

  const handleLogoutConfirm = () => {
    // ✅ رجّع الناف للأول وامسح حالة اللوجين
    setIsLoggedIn && setIsLoggedIn(false);
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("user");
    setShowLogoutModal(false);
    setCurrentPage && setCurrentPage("home");
  };

  return (
    <div style={{ backgroundColor: "#f5f7fb", minHeight: "100vh", padding: "40px 0" }}>
      <div className="container" style={{ maxWidth: 700 }}>
        <h4 style={{ color: "#6c8ebf", marginBottom: 4 }}>Profile</h4>
        <p style={{ color: "#aaa", fontSize: 13, marginBottom: 24 }}>from Component</p>

        {/* Card */}
        <div style={{ background: "#fff", borderRadius: 16, padding: "32px", boxShadow: "0 2px 16px rgba(0,0,0,0.07)" }}>

          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: 8 }}>
            <h5 style={{ fontWeight: 700, marginBottom: 2 }}>User Profile</h5>
            <p style={{ color: "#aaa", fontSize: 13 }}>Manage your account settings and preferences</p>
          </div>

          {/* Avatar + Info */}
          <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 24, marginTop: 16 }}>
            <div style={{ position: "relative" }}>
              <img
                src="https://i.pravatar.cc/80"
                alt="avatar"
                style={{ width: 80, height: 80, borderRadius: "50%", objectFit: "cover" }}
              />
              <span style={{
                position: "absolute", bottom: 4, right: 4,
                background: "#4a90d9", borderRadius: "50%", width: 22, height: 22,
                display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer"
              }}>
                <svg width="12" height="12" fill="white" viewBox="0 0 24 24"><path d="M3 17.25V21h3.75l11.06-11.06-3.75-3.75L3 17.25zm17.71-10.21a1 1 0 000-1.41l-2.34-2.34a1 1 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>
              </span>
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>{profile.firstName} {profile.lastName}</div>
              <div style={{ color: "#aaa", fontSize: 12, marginTop: 2 }}>✉ {profile.email}</div>
              <div style={{ color: "#aaa", fontSize: 12 }}>📍 {profile.location}</div>
              <div style={{ color: "#aaa", fontSize: 12 }}>📅 Member since Jan 2025</div>
            </div>
            <div style={{ marginLeft: "auto" }}>
              <span style={{
                background: "#eaf4ea", color: "#4caf50",
                borderRadius: 20, padding: "4px 12px", fontSize: 12, fontWeight: 600
              }}>✔ Verified User</span>
            </div>
          </div>

          {/* Tabs */}
          <div style={{ display: "flex", gap: 8, marginBottom: 24, borderBottom: "1px solid #eee", paddingBottom: 0 }}>
            {[
              { key: "personal", label: "👤 Personal Info" },
              { key: "notifications", label: "🔔 Notification Settings" },
              { key: "security", label: "🔒 Security" },
              { key: "saved", label: "🔖 Saved Items" },
            ].map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                style={{
                  border: "none", background: "none", padding: "8px 16px",
                  fontSize: 13, cursor: "pointer", fontWeight: activeTab === tab.key ? 600 : 400,
                  color: activeTab === tab.key ? "#4a90d9" : "#888",
                  borderBottom: activeTab === tab.key ? "2px solid #4a90d9" : "2px solid transparent",
                  marginBottom: -1
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Personal Info Form */}
          {activeTab === "personal" && (
            <div>
              <div style={{ display: "flex", gap: 16, marginBottom: 16 }}>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: 13, color: "#555", marginBottom: 4, display: "block" }}>First Name</label>
                  <input
                    className="form-control"
                    value={profile.firstName}
                    onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
                    style={{ borderRadius: 8 }}
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: 13, color: "#555", marginBottom: 4, display: "block" }}>Last Name</label>
                  <input
                    className="form-control"
                    value={profile.lastName}
                    onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
                    style={{ borderRadius: 8 }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 13, color: "#555", marginBottom: 4, display: "block" }}>Email</label>
                <input className="form-control" value={profile.email} disabled style={{ borderRadius: 8, background: "#f9f9f9" }} />
              </div>

              <div style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 13, color: "#555", marginBottom: 4, display: "block" }}>Phone Number</label>
                <input
                  className="form-control"
                  value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  style={{ borderRadius: 8 }}
                />
              </div>

              <div style={{ marginBottom: 24 }}>
                <label style={{ fontSize: 13, color: "#555", marginBottom: 4, display: "block" }}>Location</label>
                <input
                  className="form-control"
                  value={profile.location}
                  onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                  style={{ borderRadius: 8 }}
                />
              </div>

              {/* Buttons */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", gap: 12 }}>
                  <button
                    onClick={handleSave}
                    style={{
                      background: "#4a90d9", color: "#fff", border: "none",
                      borderRadius: 8, padding: "8px 20px", fontWeight: 600, cursor: "pointer"
                    }}
                  >
                    💾 Save Changes
                  </button>
                  <button
                    style={{
                      background: "none", border: "none", color: "#888",
                      padding: "8px 12px", cursor: "pointer"
                    }}
                  >
                    Cancel
                  </button>
                </div>

                {/* Logout Button */}
                <button
                  onClick={() => setShowLogoutModal(true)}
                  style={{
                    background: "none", border: "none", color: "#e74c3c",
                    fontWeight: 600, cursor: "pointer", fontSize: 14
                  }}
                >
                  ⎋ Logout
                </button>
              </div>
            </div>
          )}

          {activeTab !== "personal" && (
            <div style={{ textAlign: "center", color: "#aaa", padding: "40px 0" }}>
              Coming soon...
            </div>
          )}
        </div>
      </div>

      {/* ✅ Logout Confirmation Modal */}
      {showLogoutModal && (
        <div style={{
          position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
          background: "rgba(0,0,0,0.4)", zIndex: 9999,
          display: "flex", alignItems: "center", justifyContent: "center"
        }}>
          <div style={{
            background: "#fff", borderRadius: 16, padding: "40px 32px",
            width: 380, textAlign: "center", position: "relative",
            boxShadow: "0 8px 32px rgba(0,0,0,0.15)"
          }}>
            {/* Close X */}
            <button
              onClick={() => setShowLogoutModal(false)}
              style={{
                position: "absolute", top: 16, right: 16,
                background: "none", border: "none", fontSize: 18,
                cursor: "pointer", color: "#aaa"
              }}
            >✕</button>

            {/* Icon */}
            <div style={{
              width: 70, height: 70, borderRadius: "50%",
              background: "#fdecea", margin: "0 auto 20px",
              display: "flex", alignItems: "center", justifyContent: "center"
            }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L1 21h22L12 2z" fill="#e74c3c" opacity="0.15"/>
                <path d="M12 2L1 21h22L12 2z" stroke="#e74c3c" strokeWidth="2" strokeLinejoin="round"/>
                <line x1="12" y1="9" x2="12" y2="14" stroke="#e74c3c" strokeWidth="2" strokeLinecap="round"/>
                <circle cx="12" cy="17" r="1" fill="#e74c3c"/>
              </svg>
            </div>

            <h5 style={{ fontWeight: 700, marginBottom: 6 }}>Oh NO !</h5>
            <h6 style={{ fontWeight: 700, marginBottom: 12 }}>You are Leaving</h6>
            <p style={{ color: "#888", fontSize: 14, marginBottom: 28 }}>
              Are you sure you want to logout from TechWise ?
            </p>

            <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
              <button
                onClick={handleLogoutConfirm}
                style={{
                  background: "#e74c3c", color: "#fff", border: "none",
                  borderRadius: 8, padding: "10px 28px", fontWeight: 600,
                  cursor: "pointer", fontSize: 14
                }}
              >
                ⎋ Yes, Logout
              </button>
              <button
                onClick={() => setShowLogoutModal(false)}
                style={{
                  background: "#fff", color: "#333", border: "1px solid #ddd",
                  borderRadius: 8, padding: "10px 28px", fontWeight: 600,
                  cursor: "pointer", fontSize: 14
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfilePage;
