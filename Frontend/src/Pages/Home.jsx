import { Link } from "react-router-dom";
import {
  FaShieldAlt,
  FaLock,
  FaRocket,
  FaUserShield,
} from "react-icons/fa";

import "../styles/home.css";

function Home() {
  return (
    <div className="home-page">

      <div className="hero">

        {/* Left Section */}

        <div className="hero-left">

          <h1>JWT Authentication System</h1>

          <p>
            Build secure login & signup applications using React,
            Express, JWT and bcrypt authentication.
          </p>

          <div className="buttons">

            <Link to="/login" className="btn-link">
              <button className="login-btn">
                Login
              </button>
            </Link>

            <Link to="/signup" className="btn-link">
              <button className="signup-btn">
                Register
              </button>
            </Link>

          </div>

        </div>

        {/* Right Section */}

        <div className="hero-right">

          <div className="card">
            <FaShieldAlt className="card-icon" />
            <h3>JWT Security</h3>
            <p>Secure authentication using JSON Web Tokens.</p>
          </div>

          <div className="card">
            <FaLock className="card-icon" />
            <h3>Password Encryption</h3>
            <p>Passwords are encrypted using bcrypt hashing.</p>
          </div>

          <div className="card">
            <FaRocket className="card-icon" />
            <h3>Fast Backend</h3>
            <p>Built using Express.js REST APIs.</p>
          </div>

          <div className="card">
            <FaUserShield className="card-icon" />
            <h3>Protected Routes</h3>
            <p>Dashboard is accessible only after login.</p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Home;