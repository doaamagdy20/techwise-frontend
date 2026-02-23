import React from 'react';
import { FaRegBell } from "react-icons/fa";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../styles/navbar.css';
import logo from '../assets/image 8.svg'; 
import chat from '../assets/ChatBotButton.png'; 

const Navbar = ({ setCurrentPage, isLoggedIn, setIsLoggedIn }) => {
  return (
    <nav className="navbar navbar-expand-lg sticky-top">
      <div className="container-fluid navbar-container">

        {/* Logo */}
        <div
          className="navbar-logo"
          onClick={() => setCurrentPage('home')}
        >
          <img src={logo} alt="Logo" />
        </div>

        {/* Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-links mx-auto">

            {/* Home */}
            <li className="nav-item">
              <button
                className="nav-link btn btn-link"
                onClick={() => setCurrentPage('home')}
              >
                Home
              </button>
            </li>

            {/* ✅ Tools Dropdown — بيظهر بس بعد اللوجين */}
            {isLoggedIn && (
              <li className="nav-item dropdown">
                <button
                  className="nav-link btn btn-link dropdown-toggle"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Tools
                </button>
                <ul className="dropdown-menu">
                  <li>
                    <button className="dropdown-item" onClick={() => setCurrentPage('new-device')}>
                      New Device Recommendation
                    </button>
                  </li>
                  <li>
                    <button className="dropdown-item" onClick={() => setCurrentPage('used-device')}>
                      Used Device Evaluation
                    </button>
                  </li>
                  <li>
                    <button className="dropdown-item" onClick={() => setCurrentPage('upgrade')}>
                      Upgrade Suggestions
                    </button>
                  </li>
                  <li>
                    <button className="dropdown-item" onClick={() => setCurrentPage('compare')}>
                      Compare Devices
                    </button>
                  </li>
                  <li>
                    <button className="dropdown-item" onClick={() => setCurrentPage('performance')}>
                      Performance Analysis
                    </button>
                  </li>
                </ul>
              </li>
            )}

            {/* باقي اللينكات */}
            {['Market Alerts', 'Smart Tips', 'About', 'Contact', 'FAQ'].map(item => (
              <li className="nav-item" key={item}>
                <button
                  className="nav-link btn btn-link"
                  onClick={() => setCurrentPage(item.toLowerCase())}
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>

          {/* Right Side */}
          <div className="navbar-actions">

            {isLoggedIn ? (
              /* ✅ بعد اللوجين: Avatar + Bell + ChatBot */
              <>
                <button
                  onClick={() => setCurrentPage('profile')}
                  style={{ border: 'none', background: 'transparent', padding: 0, cursor: 'pointer' }}
                >
                  <img
                    src="https://i.pravatar.cc/36"
                    alt="profile"
                    className="avatar"
                  />
                </button>

                <button className="icon-btn position-relative notfication" onClick={() => setCurrentPage('notifications')}>
                  <FaRegBell size={12} strokeWidth={.5} className="bell" />
                  <span className="badge">2</span>
                </button>

                <button className="chat" onClick={() => setCurrentPage('chatbot')}>
                  <img src={chat} alt="ChatBot" />
                </button>
              </>
            ) : (
              /* ✅ قبل اللوجين: Sign Up + Login */
              <>
                <button
                  className="btn btn-outline-primary me-2"
                  onClick={() => setCurrentPage('signup')}
                >
                  Sign Up
                </button>
                <button
                  className="btn btn-primary"
                  onClick={() => setCurrentPage('login')}
                >
                  Login
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
