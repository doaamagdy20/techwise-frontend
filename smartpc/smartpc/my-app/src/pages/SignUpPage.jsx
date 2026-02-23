import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "../styles/signup.css";
import logo from "../assets/logo.svg";
import UserIcon from "../assets/User.svg";
import LetterIcon from "../assets/Letter.svg";
import LockIcon from "../assets/Lock.svg";
import EyeClosedIcon from "../assets/Eye_Closed.svg";
import facbook from "../assets/logos_facebook.svg";
import linkedin from "../assets/skill-icons_linkedin.svg";

const SignUpPage = ({ setCurrentPage }) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    // ✅ حفظ بيانات المستخدم في localStorage
    localStorage.setItem("registeredUser", JSON.stringify({
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      password: formData.password,
    }));

    setCurrentPage && setCurrentPage("login");
  };

  return (
    <div className="signup-page">
      <div className="signup-card">
        <div className="signup-logo">
          <img src={logo} alt="TECHWISE Logo" />
        </div>

        <h2 className="signup-title">Create Account</h2>
        <p className="signup-subtitle">Sign up to get started with Smart PC Advisor</p>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <div className="name-labels">
              <label htmlFor="firstName">First Name</label>
              <label htmlFor="lastName">Last Name</label>
            </div>
            <div className="name-row">
              <div className="input-group">
                <span className="input-group-text">
                  <img src={UserIcon} alt="User" width="24" height="24" />
                </span>
                <input
                  type="text"
                  id="firstName"
                  className="form-control signup-input"
                  placeholder="Shrouk"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  required
                />
              </div>
              <div className="input-group">
                <input
                  type="text"
                  id="lastName"
                  className="form-control signup-input signup-input-no-icon"
                  placeholder="Ramadan"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  required
                />
              </div>
            </div>
          </div>

          <div className="mb-3">
            <label htmlFor="email">Email</label>
            <div className="input-group">
              <span className="input-group-text">
                <img src={LetterIcon} alt="Email" width="24" height="24" />
              </span>
              <input
                type="email"
                id="email"
                className="form-control signup-input"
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
                className="form-control signup-input"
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

          <div className="mb-3">
            <label htmlFor="confirmPassword">Repeat Password</label>
            <div className="input-group">
              <span className="input-group-text">
                <img src={LockIcon} alt="Password" width="24" height="24" />
              </span>
              <input
                type={showConfirmPassword ? "text" : "password"}
                id="confirmPassword"
                className="form-control signup-input"
                placeholder="******************"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                required
              />
              <button type="button" className="password-toggle" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                <img src={EyeClosedIcon} alt="Toggle" width="24" height="24" />
              </button>
            </div>
          </div>

          {/* ✅ رسالة خطأ لو الباسورد مش متطابق */}
          {error && <p style={{ color: "red", fontSize: 13, marginBottom: 8 }}>{error}</p>}

          <div className="signup-terms">
            <input
              type="checkbox"
              checked={agreeToTerms}
              onChange={(e) => setAgreeToTerms(e.target.checked)}
              id="terms"
              required
            />
            <label htmlFor="terms">
              I agree to the <a href="#!">Terms of Services</a> and <a href="#!">privacy policy</a>
            </label>
          </div>

          <button type="submit" className="signup-btn w-100">Sign Up</button>
        </form>

        <div className="divider">or Sign up with</div>

        <div className="d-flex justify-content-center gap-3 mb-3">
          <button type="button" className="social-btn" aria-label="Sign up with Facebook">
            <img src={facbook} alt="Facebook" />
          </button>
          <button type="button" className="social-btn" aria-label="Sign up with Google">
            <img src="https://www.svgrepo.com/show/355037/google.svg" alt="Google" />
          </button>
          <button type="button" className="social-btn" aria-label="Sign up with LinkedIn">
            <img src={linkedin} alt="LinkedIn" />
          </button>
        </div>

        <p className="login-link">
          Already have an account?{" "}
          <a href="#!" onClick={(e) => { e.preventDefault(); setCurrentPage && setCurrentPage("login"); }}>
            Login
          </a>
        </p>
      </div>
    </div>
  );
};

export default SignUpPage;
