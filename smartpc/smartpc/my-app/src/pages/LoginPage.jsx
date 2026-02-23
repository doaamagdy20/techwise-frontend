import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "../styles/login.css";
import logo from "../assets/logo.svg";
import LetterIcon from "../assets/Letter.svg";
import LockIcon from "../assets/Lock.svg";
import EyeClosedIcon from "../assets/Eye_Closed.svg";
import facbook from "../assets/logos_facebook.svg";
import linkedin from "../assets/skill-icons_linkedin.svg";

const LoginPage = ({ setCurrentPage, setIsLoggedIn }) => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    // ✅ جيب البيانات المسجلة من localStorage
    const savedUser = localStorage.getItem("registeredUser");

    if (!savedUser) {
      setError("No account found. Please sign up first.");
      return;
    }

    const registeredUser = JSON.parse(savedUser);

    // ✅ تحقق من الإيميل والباسورد
    if (
      formData.email === registeredUser.email &&
      formData.password === registeredUser.password
    ) {
      setIsLoggedIn && setIsLoggedIn(true);
      localStorage.setItem("isLoggedIn", "true");
      setCurrentPage && setCurrentPage("home");
    } else {
      setError("Incorrect email or password. Please try again.");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <img src={logo} alt="TECHWISE Logo" />
        </div>

        <h2 className="login-title">Welcome Back</h2>
        <p className="login-subtitle">Please Login to your account</p>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="email">Email</label>
            <div className="input-group">
              <span className="input-group-text">
                <img src={LetterIcon} alt="Email" width="24" height="24" />
              </span>
              <input
                type="email"
                id="email"
                className="form-control login-input"
                placeholder="sr1734@fayoum.edu.eg"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="mb-3">
            <label htmlFor="password">Password</label>
            <div className="input-group">
              <span className="input-group-text">
                <img src={LockIcon} alt="Password" width="24" height="24" />
              </span>
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                className="form-control login-input"
                placeholder="******************"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
              />
              <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
                <img src={EyeClosedIcon} alt="Toggle" width="24" height="24" />
              </button>
            </div>
          </div>

          {/* ✅ رسالة خطأ لو الإيميل أو الباسورد غلط */}
          {error && <p style={{ color: "red", fontSize: 13, marginBottom: 8 }}>{error}</p>}

          <div className="login-options d-flex justify-content-between align-items-center">
            <div className="d-flex align-items-center">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                id="remember"
              />
              <label htmlFor="remember" style={{ marginLeft: "6px" }}>Remember me</label>
            </div>
            <a href="#!" onClick={(e) => { e.preventDefault(); setCurrentPage && setCurrentPage("reset"); }}>
              Forgot Password?
            </a>
          </div>

          <button type="submit" className="login-btn w-100">Login</button>
        </form>

        <div className="divider">or Login with</div>

        <div className="d-flex justify-content-center gap-3 mb-3">
          <button type="button" className="social-btn" aria-label="Login with Facebook">
            <img src={facbook} alt="Facebook" />
          </button>
          <button type="button" className="social-btn" aria-label="Login with Google">
            <img src="https://www.svgrepo.com/show/355037/google.svg" alt="Google" />
          </button>
          <button type="button" className="social-btn" aria-label="Login with LinkedIn">
            <img src={linkedin} alt="LinkedIn" />
          </button>
        </div>

        <p className="signup-link">
          Don't have an account?{" "}
          <a href="#!" onClick={(e) => { e.preventDefault(); setCurrentPage && setCurrentPage("signup"); }}>
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
