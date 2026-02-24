import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const ProfilePage = ({ setCurrentPage, setIsLoggedIn }) => {
  const [activeTab, setActiveTab] = useState("personal");
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const [profile, setProfile] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : {
      firstName: "Shrouk", lastName: "Ramadan",
      email: "sr1734@fayoum.edu.eg", phone: "+1 (555) 123-4567", location: "Fayoum",
    };
  });

  const [notifications, setNotifications] = useState({
    push: true, email: true, priceDrops: true,
  });

  const [security, setSecurity] = useState({
    current: "", newPass: "", confirm: "",
    showCurrent: false, showNew: false, showConfirm: false,
  });

  const handleSave = () => {
    localStorage.setItem("user", JSON.stringify(profile));
    alert("Profile updated successfully!");
  };

  const handleLogoutConfirm = () => {
    setIsLoggedIn && setIsLoggedIn(false);
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("user");
    setShowLogoutModal(false);
    setCurrentPage && setCurrentPage("home");
  };

  // SVG Icons
  const PersonIcon   = ({ color }) => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>;
  const GearIcon     = ({ color }) => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z"/></svg>;
  const LockIcon2    = ({ color }) => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>;
  const HistoryIcon  = ({ color }) => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 102.13-9.36L1 10"/></svg>;
  const LogoutIcon   = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#e74c3c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 17l5-5-5-5"/><line x1="21" y1="12" x2="9" y2="12"/><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/></svg>;
  const SaveIcon     = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>;
  const MailIcon     = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#aaa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>;
  const PinIcon      = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#aaa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>;
  const CalIcon      = () => <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#aaa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>;
  const VerifyIcon   = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4a90d9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>;

  const tabs = [
    { key: "personal",      Icon: PersonIcon,  label: "Personal Info" },
    { key: "notifications", Icon: GearIcon,    label: "Notification Settings" },
    { key: "security",      Icon: LockIcon2,   label: "Security" },
    { key: "saved",         Icon: HistoryIcon, label: "Saved Items" },
  ];

  return (
    <div style={s.page}>
      <div style={s.container}>
        {/* Main Card */}
        <div style={s.card}>

          {/* Title inside card */}
          <h2 style={s.pageTitle}>User Profile</h2>
          <p style={s.pageSubtitle}>Manage your account settings and preferences</p>

          {/* Avatar + Info Row */}
          <div style={s.avatarRow}>
            <div style={{ position: "relative", flexShrink: 0 }}>
              <img src="https://i.pravatar.cc/90?img=47" alt="avatar" style={s.avatar} />
              <span style={s.editBadge}>
                <svg width="11" height="11" fill="white" viewBox="0 0 24 24">
                  <path d="M3 17.25V21h3.75l11.06-11.06-3.75-3.75L3 17.25zm17.71-10.21a1 1 0 000-1.41l-2.34-2.34a1 1 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
                </svg>
              </span>
            </div>

            <div style={{ flex: 1 }}>
              <div style={s.userName}>{profile.firstName} {profile.lastName}</div>
              <div style={s.userMeta}><MailIcon /> {profile.email}</div>
              <div style={s.userMeta}><PinIcon /> {profile.location}</div>
              <div style={s.userMeta}><CalIcon /> Member since Jan 2026</div>
            </div>

            {/* Verified badge - blue with border */}
            <span style={s.verifiedBadge}>
              <VerifyIcon /> Verified User
            </span>
          </div>

          {/* Tabs */}
          <div style={s.tabBar}>
            {tabs.map(tab => {
              const active = activeTab === tab.key;
              return (
                <button key={tab.key} onClick={() => setActiveTab(tab.key)}
                  style={{
                    ...s.tabBtn,
                    color: active ? "#4a90d9" : "#888",
                    background: active ? "#eef4fd" : "transparent",
                    fontWeight: active ? 600 : 400,
                  }}
                >
                  <tab.Icon color={active ? "#4a90d9" : "#888"} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Personal Info Form */}
          {activeTab === "personal" && (
            <div>
              <div style={s.formRow}>
                <div style={s.formGroup}>
                  <label style={s.label}>First Name</label>
                  <input className="form-control" value={profile.firstName}
                    onChange={(e) => setProfile({ ...profile, firstName: e.target.value })} style={s.input} />
                </div>
                <div style={s.formGroup}>
                  <label style={s.label}>Last Name</label>
                  <input className="form-control" value={profile.lastName}
                    onChange={(e) => setProfile({ ...profile, lastName: e.target.value })} style={s.input} />
                </div>
              </div>

              <div style={{ marginBottom: 16 }}>
                <label style={s.label}>Email</label>
                <input className="form-control" value={profile.email} disabled
                  style={{ ...s.input, background: "#f4f4f4", color: "#aaa" }} />
              </div>

              <div style={{ marginBottom: 16 }}>
                <label style={s.label}>Phone Number</label>
                <input className="form-control" value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })} style={s.input} />
              </div>

              <div style={{ marginBottom: 12 }}>
                <label style={s.label}>Location</label>
                <input className="form-control" value={profile.location}
                  onChange={(e) => setProfile({ ...profile, location: e.target.value })} style={s.input} />
              </div>

              <div style={s.actionRow}>
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <button onClick={handleSave} style={s.saveBtn}>
                    <span style={{ display:"inline-flex", alignItems:"center", gap:6 }}>
                      <SaveIcon /> Save Changes
                    </span>
                  </button>
                  <button style={s.cancelBtn}>Cancel</button>
                </div>
                <button onClick={() => setShowLogoutModal(true)} style={s.logoutBtn}>
                  <span style={{ display:"inline-flex", alignItems:"center", gap:6 }}>
                    <LogoutIcon /> Logout
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* Notification Settings Tab */}
          {activeTab === "notifications" && (
            <div>
              <div style={s.tabSection}>
                <div style={s.tabSectionHeader}>
                  <span style={s.tabSectionIcon}><GearIcon color="#4a90d9" /></span>
                  <div>
                    <div style={s.tabSectionTitle}>Notification Settings</div>
                    <div style={s.tabSectionSub}>Manage how you receive updates and alerts</div>
                  </div>
                </div>

                {[
                  { key: "push",       label: "Push Notifications",  sub: "Receive real-time notifications" },
                  { key: "email",      label: "Email Updates",        sub: "Get weekly PC recommendation updates" },
                  { key: "priceDrops", label: "Price Drop Alerts",    sub: "Get notified when prices drop on saved items" },
                ].map((item, i, arr) => (
                  <div key={item.key} style={{ ...s.toggleRow, borderBottom: i < arr.length - 1 ? "1px solid #f0f0f0" : "none" }}>
                    <div>
                      <div style={s.toggleLabel}>{item.label}</div>
                      <div style={s.toggleSub}>{item.sub}</div>
                    </div>
                    <div
                      onClick={() => setNotifications({ ...notifications, [item.key]: !notifications[item.key] })}
                      style={{
                        ...s.toggle,
                        background: notifications[item.key] ? "#4a90d9" : "#ddd",
                      }}
                    >
                      <div style={{ ...s.toggleThumb, left: notifications[item.key] ? "20px" : "3px" }} />
                    </div>
                  </div>
                ))}
              </div>

              <div style={s.actionRow}>
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <button onClick={handleSave} style={s.saveBtn}>
                    <span style={{ display:"inline-flex", alignItems:"center", gap:6 }}><SaveIcon /> Save Changes</span>
                  </button>
                  <button style={s.cancelBtn}>Cancel</button>
                </div>
                <button onClick={() => setShowLogoutModal(true)} style={s.logoutBtn}>
                  <span style={{ display:"inline-flex", alignItems:"center", gap:6 }}><LogoutIcon /> Logout</span>
                </button>
              </div>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === "security" && (
            <div>
              <div style={s.tabSection}>
                <div style={s.tabSectionHeader}>
                  <span style={s.tabSectionIcon}><LockIcon2 color="#4a90d9" /></span>
                  <div>
                    <div style={s.tabSectionTitle}>Security Settings</div>
                    <div style={s.tabSectionSub}>Manage your password and security preferences</div>
                  </div>
                </div>

                {[
                  { key: "current",  showKey: "showCurrent", label: "Current Password",  placeholder: "Enter Your Current Password" },
                  { key: "newPass",  showKey: "showNew",     label: "New Password",       placeholder: "Enter Your New  Password" },
                  { key: "confirm",  showKey: "showConfirm", label: "Confirm Password",   placeholder: "Confirm Your New  Password" },
                ].map(item => (
                  <div key={item.key} style={{ marginBottom: 16 }}>
                    <label style={s.label}>{item.label}</label>
                    <div style={{ position: "relative" }}>
                      <span style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)" }}>
                        <LockIcon2 color="#aaa" />
                      </span>
                      <input
                        className="form-control"
                        type={security[item.showKey] ? "text" : "password"}
                        placeholder={item.placeholder}
                        value={security[item.key]}
                        onChange={(e) => setSecurity({ ...security, [item.key]: e.target.value })}
                        style={{ ...s.input, paddingLeft: 36, paddingRight: 40 }}
                      />
                      <button
                        type="button"
                        onClick={() => setSecurity({ ...security, [item.showKey]: !security[item.showKey] })}
                        style={{ position:"absolute", right:12, top:"50%", transform:"translateY(-50%)", background:"none", border:"none", cursor:"pointer", color:"#aaa" }}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}

                {/* Password Requirements */}
                <div style={s.requirements}>
                  <div style={{ fontWeight: 600, color: "#4a90d9", marginBottom: 8, display:"flex", alignItems:"center", gap:6 }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4a90d9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                    Password Requirements:
                  </div>
                  {["At least 8 characters long","Include uppercase and lowercase letters","Include at least one number","Include at least one special character"].map(r => (
                    <div key={r} style={{ color: "#4a90d9", fontSize: 13, marginBottom: 4 }}>• {r}</div>
                  ))}
                </div>
              </div>

              <div style={s.actionRow}>
                <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                  <button onClick={handleSave} style={s.saveBtn}>
                    <span style={{ display:"inline-flex", alignItems:"center", gap:6 }}><SaveIcon /> Save Changes</span>
                  </button>
                  <button style={s.cancelBtn}>Cancel</button>
                </div>
                <button onClick={() => setShowLogoutModal(true)} style={s.logoutBtn}>
                  <span style={{ display:"inline-flex", alignItems:"center", gap:6 }}><LogoutIcon /> Logout</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === "saved" && (
            <div style={{ textAlign: "center", color: "#aaa", padding: "48px 0", fontSize: 14 }}>
              Coming soon...
            </div>
          )}
        </div>
      </div>

      {/* Logout Modal */}
      {showLogoutModal && (
        <div style={s.overlay}>
          <div style={s.modal}>
            <button onClick={() => setShowLogoutModal(false)} style={s.closeBtn}>✕</button>
            <div style={s.modalIcon}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L1 21h22L12 2z" fill="#e74c3c" opacity="0.15"/>
                <path d="M12 2L1 21h22L12 2z" stroke="#e74c3c" strokeWidth="2" strokeLinejoin="round"/>
                <line x1="12" y1="9" x2="12" y2="14" stroke="#e74c3c" strokeWidth="2" strokeLinecap="round"/>
                <circle cx="12" cy="17" r="1" fill="#e74c3c"/>
              </svg>
            </div>
            <h5 style={{ fontWeight: 700, marginBottom: 4 }}>Oh NO !</h5>
            <h6 style={{ fontWeight: 700, marginBottom: 10 }}>You are Leaving</h6>
            <p style={{ color: "#888", fontSize: 14, marginBottom: 28 }}>
              Are you sure you want to logout from TechWise ?
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
              <button onClick={handleLogoutConfirm} style={s.modalLogoutBtn}>
                <span style={{ display:"inline-flex", alignItems:"center", gap:6 }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 17l5-5-5-5"/><line x1="21" y1="12" x2="9" y2="12"/><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/></svg>
                  Yes, Logout
                </span>
              </button>
              <button onClick={() => setShowLogoutModal(false)} style={s.modalCancelBtn}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const s = {
  page: {
    backgroundColor: "#f5f7fb",
    minHeight: "unset",
    padding: "20px 16px",
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
  },
  container: { maxWidth: 700, margin: "0 auto" },
  card: {
    background: "#fff",
    borderRadius: 16,
    padding: "28px 32px",
    boxShadow: "0 2px 20px rgba(0,0,0,0.07)",
  },
  pageTitle: {
    fontSize: 26, fontWeight: 700, color: "#155DFC",
    textAlign: "center", marginBottom: 6,
  },
  pageSubtitle: {
    fontSize: 13, color: "#aaa",
    textAlign: "center", marginBottom: 28,
  },
  avatarRow: {
    display: "flex", alignItems: "flex-start",
    gap: 18, marginBottom: 28,
  },
  avatar: {
    width: 88, height: 88, borderRadius: "50%",
    objectFit: "cover", border: "3px solid #e8f0fb",
  },
  editBadge: {
    position: "absolute", bottom: 4, right: 4,
    background: "#155DFC", borderRadius: "50%",
    width: 22, height: 22,
    display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
  },
  userName: { fontWeight: 700, fontSize: 17, marginBottom: 6, color: "#1a1a1a" },
  userMeta: {
    color: "#aaa", fontSize: 12, marginBottom: 3,
    display: "flex", alignItems: "center", gap: 5,
  },
  verifiedBadge: {
    display: "inline-flex", alignItems: "center", gap: 5,
    background: "#fff", color: "#155DFC",
    border: "1px solid #c8dff7",
    borderRadius: 20, padding: "5px 14px",
    fontSize: 12, fontWeight: 600,
    whiteSpace: "nowrap", alignSelf: "flex-start",
  },
  tabBar: {
    display: "flex", gap: 4, marginBottom: 24,
    border: "1px solid #e5e7eb", borderRadius: 10,
    padding: 4, background: "#fff",
  },
  tabBtn: {
    border: "none", padding: "8px 14px", fontSize: 13,
    cursor: "pointer", transition: "all 0.2s",
    whiteSpace: "nowrap", borderRadius: 8, flex: 1,
    display: "inline-flex", alignItems: "center", gap: 6,
    justifyContent: "center",
  },
  formRow: { display: "flex", gap: 16, marginBottom: 16 },
  formGroup: { flex: 1 },
  label: { fontSize: 13, color: "#555", marginBottom: 6, display: "block", fontWeight: 500 },
  input: { borderRadius: 8, fontSize: 14, border: "1px solid #e5e7eb", background: "#f9fafb" },
  actionRow: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  saveBtn: {
    background: "#155DFC", color: "#fff", border: "none",
    borderRadius: 8, padding: "9px 22px", fontWeight: 600, fontSize: 14, cursor: "pointer",
  },
  cancelBtn: {
    background: "#fff", border: "1px solid #ddd", color: "#333",
    padding: "8px 20px", cursor: "pointer", fontSize: 14, borderRadius: 8, fontWeight: 500,
  },
  logoutBtn: {
    background: "#fdecea", border: "none", color: "#e74c3c",
    fontWeight: 600, cursor: "pointer", fontSize: 13, borderRadius: 8, padding: "9px 18px",
  },
  overlay: {
    position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
    background: "rgba(0,0,0,0.4)", zIndex: 9999,
    display: "flex", alignItems: "center", justifyContent: "center",
  },
  modal: {
    background: "#fff", borderRadius: 16, padding: "40px 32px",
    width: 380, textAlign: "center", position: "relative",
    boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
  },
  closeBtn: {
    position: "absolute", top: 14, right: 16,
    background: "none", border: "none", fontSize: 18, cursor: "pointer", color: "#aaa",
  },
  modalIcon: {
    width: 70, height: 70, borderRadius: "50%", background: "#fdecea",
    margin: "0 auto 20px", display: "flex", alignItems: "center", justifyContent: "center",
  },
  modalLogoutBtn: {
    background: "#e74c3c", color: "#fff", border: "none",
    borderRadius: 8, padding: "10px 28px", fontWeight: 600, cursor: "pointer", fontSize: 14,
  },
  tabSection: {
    border: "1px solid #e8f0fb",
    borderRadius: 10,
    padding: "20px",
    marginBottom: 20,
    background: "#fafcff",
  },
  tabSectionHeader: {
    display: "flex", alignItems: "center", gap: 10, marginBottom: 16,
  },
  tabSectionIcon: {
    background: "#eef4fd", borderRadius: "50%",
    width: 32, height: 32,
    display: "flex", alignItems: "center", justifyContent: "center",
    flexShrink: 0,
  },
  tabSectionTitle: { fontWeight: 700, fontSize: 16, color: "#1a1a1a" },
  tabSectionSub: { fontSize: 12, color: "#aaa", marginTop: 2 },
  toggleRow: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    padding: "14px 0",
  },
  toggleLabel: { fontWeight: 500, fontSize: 14, color: "#1a1a1a" },
  toggleSub: { fontSize: 12, color: "#4a90d9", marginTop: 2 },
  toggle: {
    width: 42, height: 24, borderRadius: 12, cursor: "pointer",
    position: "relative", transition: "background 0.2s", flexShrink: 0,
  },
  toggleThumb: {
    position: "absolute", top: 3, width: 18, height: 18,
    borderRadius: "50%", background: "#fff",
    transition: "left 0.2s", boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
  },
  requirements: {
    background: "#eef4fd", border: "1px solid #c8dff7",
    borderRadius: 10, padding: "16px 20px", marginTop: 8,
  },
  modalCancelBtn: {
    background: "#fff", color: "#333", border: "1px solid #ddd",
    borderRadius: 8, padding: "10px 28px", fontWeight: 600, cursor: "pointer", fontSize: 14,
  },
};

export default ProfilePage;
