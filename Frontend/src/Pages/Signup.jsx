import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaUser
} from "react-icons/fa";

import API from "../services/api";
import "../styles/signup.css";

function Signup() {

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const changeHandler = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  };

  const register = async (e) => {

    e.preventDefault();

    if (user.password !== user.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {

      const data = {
        email: user.email,
        password: user.password
      };

      const res = await API.post("/register", data);

      alert(res.data.msg);

      navigate("/login");

    } catch (err) {
      alert("Registration Failed");
    }
  };

  return (

    <div className="signup-page">

      <div className="signup-card">

        <h1>Create Account</h1>

        <p>Register to continue</p>

        <form onSubmit={register}>

          <div className="input-group">

            <FaUser className="icon"/>

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={user.name}
              onChange={changeHandler}
            />

          </div>

          <div className="input-group">

            <FaEnvelope className="icon"/>

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={user.email}
              onChange={changeHandler}
              required
            />

          </div>

          <div className="input-group">

            <FaLock className="icon"/>

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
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

          <div className="input-group">

            <FaLock className="icon"/>

            <input
              type={showConfirm ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm Password"
              value={user.confirmPassword}
              onChange={changeHandler}
              required
            />

            <span
              className="eye"
              onClick={() => setShowConfirm(!showConfirm)}
            >
              {showConfirm ? <FaEyeSlash/> : <FaEye/>}
            </span>

          </div>

          <button className="signup-btn">

            Register

          </button>

        </form>

        <p className="bottom-text">

          Already have an account?

          <Link to="/login">

            Login

          </Link>

        </p>

      </div>

    </div>

  );
}

export default Signup;