import React, { useState } from "react";

// استيراد Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

// استيراد ملف الأنماط الخاص بالصفحة
import "../styles/login.css";

// استيراد الصور والأيقونات
import logo from "../assets/logo.svg";
import LetterIcon from "../assets/Letter.svg";

const bgStyles = {
  wrapper: {
    minHeight: '100vh',
    width: '100%',
    background: '#ffffff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '50px',
    position: 'relative',
    overflow: 'hidden',
    fontFamily: "'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  circle: {
    position: 'absolute',
    borderRadius: '50%',
    background: '#ABC5FF',
    zIndex: 0,
  },
  circleLeft: {
    width: '300px',
    height: '320px',
    top: '90px',
    left: '-170px',
    opacity: 0.8,
  },
  circleRight: {
    width: '300px',
    height: '350px',
    bottom: '-120px',
    right: '-170px',
    opacity: 0.8,
  },
  circleTopRight: {
    width: '300px',
    height: '350px',
    top: '-220px',
    right: '-400px',
    opacity: 0.6,
    zIndex: -1,
  },
};

const ResetPasswordPage = ({ setCurrentPage }) => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div style={bgStyles.wrapper}>
      {/* إخفاء دائرة ::before اللي بتيجي من login.css */}
      <style>{`.login-card::before { display: none !important; }`}</style>
      {/* الدائرة الأولى - شمال يسار */}
      <div style={{ ...bgStyles.circle, ...bgStyles.circleLeft }} />
      {/* الدائرة الثانية - يمين تحت */}
      <div style={{ ...bgStyles.circle, ...bgStyles.circleRight }} />


      <div className="login-card" style={{ position: 'relative', zIndex: 1 }}>
        {/* Logo Section */}
        <div className="login-logo">
          <img src={logo} alt="TECHWISE Logo" />
        </div>

        {/* Titles */}
        <h2 className="login-title">Reset Password</h2>
        <p className="login-subtitle">
          please Enter your registered email and we'll send you a code
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {/* Email Field */}
          <div className="mb-4">
            <div className="input-group">
              <span className="input-group-text">
                <img src={LetterIcon} alt="Email" width="24" height="24" />
              </span>
              <input
                type="email"
                id="reset-email"
                className="form-control login-input"
                placeholder="sr1734@fayoum.edu.eg"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Send Code Button */}
          <button
            type="submit"
            className="login-btn w-100"
            onClick={() => setCurrentPage("verify")}
          >
            Send Code
          </button>
        </form>

        {/* Back to Login Link */}
        <p className="signup-link">
          Remembered your password?{" "}
          <a
            href="#!"
            onClick={(e) => {
              e.preventDefault();
              setCurrentPage("login");
            }}
          >
            Back to Login
          </a>
        </p>
      </div>
    </div>
  );
};

export default ResetPasswordPage;
