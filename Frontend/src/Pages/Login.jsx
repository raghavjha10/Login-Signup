import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

import API from "../services/api";
import "../styles/login.css";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const changeHandler = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const login = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await API.post("/login", user);

      alert(res.data.msg);

      if (res.data.token) {
        localStorage.setItem("token", res.data.token);

        navigate("/dashboard");
      }
    } catch (err) {
      alert("Invalid Email or Password");
    }

    setLoading(false);
  };

  return (
    <div className="login-page">

      <div className="login-card">

        <h1>Welcome Back 👋</h1>

        <p>Login to continue</p>

        <form onSubmit={login}>

          <div className="input-group">

            <FaEnvelope className="icon"/>

            <input
              type="email"
              placeholder="Email"
              name="email"
              value={user.email}
              onChange={changeHandler}
              required
            />

          </div>

          <div className="input-group">

            <FaLock className="icon"/>

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              name="password"
              value={user.password}
              onChange={changeHandler}
              required
            />

            <span
              className="eye"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash/> : <FaEye/>}
            </span>

          </div>

          <button
            className="login-btn"
            disabled={loading}
          >
            {loading ? "Logging In..." : "Login"}
          </button>

        </form>

        <div className="divider">
          OR
        </div>

        <p className="bottom-text">

          Don't have an account?

          <Link to="/signup">

            Create Account

          </Link>

        </p>

      </div>

    </div>
  );
}

export default Login;